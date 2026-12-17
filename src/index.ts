export type AnyFunction = (...args: any[]) => unknown;

export type Children =
  | Def
  | string
  | number
  | false
  | null
  | undefined
  | void
  | Children[];

export type Component = ((props: any) => Children) & {
  memo?: (a: Props, b: Props) => boolean;
};

export type TagName = keyof HTMLElementTagNameMap | keyof SVGElementTagNameMap;

export type Type = Component | TagName;

export type SharedElementProps<T = unknown> = {
  children?: Children;
  ref?: Ref<T | null> | null;
  style?: Partial<CSSStyleDeclaration> | string | null;
};

export type DataAttributes = { [K in `data-${string}`]?: string | null };
export type SVGAttributes = DataAttributes & {
  accumulate?: 'none' | 'sum' | null;
  additive?: 'replace' | 'sum' | null;
  'alignment-baseline'?: string | null;
  amplitude?: string | null;
  attributeName?: string | null;
  azimuth?: string | null;
  baseFrequency?: string | null;
  'baseline-shift'?: string | null;
  begin?: string | null;
  bias?: string | null;
  by?: string | null;
  calcMode?: string | null;
  class?: string | null;
  clipPathUnits?: string | null;
  'clip-path'?: string | null;
  'clip-rule'?: string | null;
  color?: string | null;
  'color-interpolation'?: 'auto' | 'sRGB' | 'linearRGB' | 'inherit' | null;
  'color-interpolation-filters'?: string | null;
  crossorigin?: string | null;
  cursor?: string | null;
  cx?: string | null;
  cy?: string | null;
  d?: string | null;
  decoding?: string | null;
  diffuseConstant?: string | null;
  direction?: string | null;
  display?: string | null;
  divisor?: string | null;
  'dominant-baseline'?: string | null;
  dur?: string | null;
  dx?: string | null;
  dy?: string | null;
  edgeMode?: string | null;
  elevation?: string | null;
  end?: string | null;
  exponent?: string | null;
  fill?: string | null;
  'fill-opacity'?: string | null;
  'fill-rule'?: 'nonzero' | 'evenodd' | 'inherit' | null;
  filter?: string | null;
  filterUnits?: string | null;
  'flood-color'?: string | null;
  'flood-opacity'?: string | null;
  'font-family'?: string | null;
  'font-size'?: string | null;
  'font-size-adjust'?: string | null;
  'font-stretch'?: string | null;
  'font-style'?: string | null;
  'font-variant'?: string | null;
  'font-weight'?: string | null;
  fr?: string | null;
  from?: string | null;
  fx?: string | null;
  fy?: string | null;
  gradientTransform?: string | null;
  gradientUnits?: string | null;
  height?: string | null;
  href?: string | null;
  hreflang?: string | null;
  id?: string | null;
  'image-rendering'?: string | null;
  in?: string | null;
  in2?: string | null;
  intercept?: string | null;
  k1?: string | null;
  k2?: string | null;
  k3?: string | null;
  k4?: string | null;
  kernelMatrix?: string | null;
  kernelUnitLength?: string | null;
  keyPoints?: string | null;
  keySplines?: string | null;
  keyTimes?: string | null;
  lang?: string | null;
  lengthAdjust?: string | null;
  'letter-spacing'?: string | null;
  'lighting-color'?: string | null;
  limitingConeAngle?: string | null;
  local?: string | null;
  'marker-end'?: string | null;
  'marker-mid'?: string | null;
  'marker-start'?: string | null;
  markerHeight?: string | null;
  markerUnits?: string | null;
  markerWidth?: string | null;
  mask?: string | null;
  maskContentUnits?: string | null;
  maskUnits?: string | null;
  max?: string | null;
  media?: string | null;
  method?: string | null;
  min?: string | null;
  mode?: string | null;
  numOctaves?: string | null;
  offset?: string | null;
  opacity?: string | null;
  operator?: string | null;
  order?: string | null;
  orient?: string | null;
  origin?: string | null;
  overflow?: string | null;
  'overline-position'?: string | null;
  'overline-thickness'?: string | null;
  'paint-order'?: string | null;
  path?: string | null;
  pathLength?: string | null;
  patternContentUnits?: string | null;
  patternTransform?: string | null;
  patternUnits?: string | null;
  ping?: string | null;
  'pointer-events'?: string | null;
  points?: string | null;
  pointsAtX?: string | null;
  pointsAtY?: string | null;
  pointsAtZ?: string | null;
  preserveAlpha?: string | null;
  preserveAspectRatio?: string | null;
  primitiveUnits?: string | null;
  r?: string | null;
  radius?: string | null;
  referrerPolicy?: string | null;
  refX?: string | null;
  refY?: string | null;
  rel?: string | null;
  'rendering-intent'?: string | null;
  repeatCount?: string | null;
  repeatDur?: string | null;
  requiredExtensions?: string | null;
  restart?: string | null;
  result?: string | null;
  rotate?: string | null;
  rx?: string | null;
  ry?: string | null;
  scale?: string | null;
  seed?: string | null;
  'shape-rendering'?:
    | 'auto'
    | 'optimizeSpeed'
    | 'crispEdges'
    | 'geometricPrecision'
    | null;
  side?: string | null;
  slope?: string | null;
  spacing?: string | null;
  specularConstant?: string | null;
  specularExponent?: string | null;
  speed?: string | null;
  spreadMethod?: 'pad' | 'reflect' | 'repeat' | null;
  startOffset?: string | null;
  stdDeviation?: string | null;
  stitchTiles?: string | null;
  'stop-color'?: string | null;
  'stop-opacity'?: string | null;
  'strikethrough-position'?: string | null;
  'strikethrough-thickness'?: string | null;
  stroke?: string | null;
  'stroke-dasharray'?: string | null;
  'stroke-dashoffset'?: string | null;
  'stroke-linecap'?: 'butt' | 'round' | 'square' | 'inherit' | null;
  'stroke-linejoin'?: 'miter' | 'round' | 'bevel' | 'inherit' | null;
  'stroke-miterlimit'?: string | null;
  'stroke-opacity'?: string | null;
  'stroke-width'?: string | null;
  style?: string | null;
  surfaceScale?: string | null;
  systemLanguage?: string | null;
  tabindex?: string | null;
  tableValues?: string | null;
  target?: string | null;
  targetX?: string | null;
  targetY?: string | null;
  'text-anchor'?: string | null;
  'text-decoration'?: string | null;
  'text-rendering'?: string | null;
  textLength?: string | null;
  to?: string | null;
  transform?: string | null;
  'transform-origin'?: string | null;
  type?: string | null;
  'underline-position'?: string | null;
  'underline-thickness'?: string | null;
  'unicode-bidi'?: string | null;
  values?: string | null;
  'vector-effect'?: string | null;
  viewBox?: string | null;
  visibility?: string | null;
  width?: string | null;
  'word-spacing'?: string | null;
  'writing-mode'?: string | null;
  x?: string | null;
  x1?: string | null;
  x2?: string | null;
  xChannelSelector?: string | null;
  xmlns?: string | null;
  y?: string | null;
  y1?: string | null;
  y2?: string | null;
  yChannelSelector?: string | null;
  z?: string | null;
};
export type ElementAttributes<T extends Element> = T extends SVGElement
  ? SVGAttributes
  : DataAttributes;

export type SimpleProps<T> = {
  [
    K in keyof T as T[K] extends
      | string
      | number
      | boolean
      | AnyFunction
      | null
      | undefined
      ? K
      : never
  ]?:
    | (NonNullable<T[K]> extends (
        this: GlobalEventHandlers,
        event: infer E
      ) => any
        ? (event: E & { currentTarget: T; target: Element }) => any
        : T[K])
    | null;
};

export type ElementProps<
  T extends Element,
  SimpleTProps = SimpleProps<T>,
  SharedProps = SharedElementProps<T>,
  Attributes = ElementAttributes<T>
> = {
  [K in keyof SimpleTProps | keyof SharedProps | keyof Attributes]?:
    | (K extends keyof SimpleTProps ? SimpleTProps[K] : never)
    | (K extends keyof SharedProps ? SharedProps[K] : never)
    | (K extends keyof Attributes ? Attributes[K] : never);
};

export type UnknownElementProps = SharedElementProps & { [K: string]: unknown };

export type Props<T = unknown> = T extends Component
  ? Parameters<T>[0] extends undefined
    ? Record<keyof any, never>
    : Parameters<T>[0]
  : T extends keyof HTMLElementTagNameMap
    ? ElementProps<HTMLElementTagNameMap[T]>
    : T extends keyof SVGElementTagNameMap
      ? ElementProps<SVGElementTagNameMap[T]>
      : UnknownElementProps;

export type Key = unknown;

export type Def = { type: Type; props: Props; key: Key };

export type Ref<T> = { current: T };

export type BeforeEffect = (() => unknown) | void;

export type AfterEffect = () => BeforeEffect;

export type Effect = {
  before: BeforeEffect;
  after: AfterEffect | undefined;
  deps: unknown[] | undefined;
};

export type Queues = {
  afterEffects: Vnode[];
  inserts: Vnode[];
  nodeUpdates: (Vnode | Props)[];
  removes: (Element | Text)[];
  updates: Set<Vnode>;
};

export type ParentNode = Element | ShadowRoot;

export type Vnode = {
  child: Vnode | null;
  contexts: Map<Context<unknown>, { deps: Set<Vnode>; value: unknown }> | null;
  depth: number;
  effects: Effect[] | null;
  index: number;
  key: Key;
  lastNode: Element | Text | null;
  node: Element | Text | null;
  catch: (exception: unknown) => void;
  parent: Vnode | null;
  parentNode: ParentNode;
  prevNode: Element | Text | null;
  props: Props;
  queues: Queues;
  refs: Ref<unknown>[] | null;
  sibling: Vnode | null;
  state:
    | 0 // idle
    | 1 // needs update
    | 2 // child needs update
    | 3; // removed
  type: Type;
};

export type Context<T> = ((props: {
  children?: Children;
  value: T;
}) => Children) & { value: T };

export type SetState<T> = <U extends T>(
  value: (T extends AnyFunction ? never : U) | ((current: T) => U)
) => U;

export type State<T> = [T, SetState<T>];

const { console, Element, queueMicrotask } = globalThis;

export const jsx = <T extends Type>(
  type: T,
  props: Props<T>,
  key?: Key
): Def => ({ type, props, key });

export const jsxs = jsx;

export const jsxDEV = jsx;

export const jsxsDEV = jsx;

const emptyObject = {} as const;

const emptyType = {} as Type;

const emptyDef = jsx(emptyType, emptyObject as never);

const emptyArray = [] as unknown[];

const textType = {} as Type;

const moveBefore =
  'moveBefore' in Element.prototype ? 'moveBefore' : 'insertBefore';

const svgNs = 'http://www.w3.org/2000/svg';

const defaultCatch: Vnode['catch'] = exception => console.error(exception);

const isEmpty = (value: unknown) =>
  value == null || value === false || value === '';

const isFunction = (value: unknown): value is AnyFunction =>
  typeof value === 'function';

const isObject = (value: unknown): value is { [key: string]: unknown } =>
  typeof value === 'object' && value !== null;

export const Fragment = (props: { children?: Children }) => props.children;

export const Try = (props: { children?: Children; catch: Vnode['catch'] }) => {
  (currentVnode as Vnode).catch = props.catch;
  return props.children;
};

const defaultMemo = (prev: Props, next: Props) => {
  if (prev === next) return true;

  for (const key in prev) if (prev[key] !== next[key]) return false;

  for (const key in next) if (!(key in prev)) return false;

  return true;
};

export const memo = <T extends Component>(
  Component: T,
  memo: (a: Props, b: Props) => boolean = defaultMemo
): T => {
  Component.memo = memo;
  return Component;
};

export const createContext = <T>(value: T) => {
  const Context: Context<T> = ({ value, children }) => {
    const vnode = currentVnode as Vnode;

    const context = useMemo(() => {
      const context = { deps: new Set<Vnode>(), value };
      vnode.contexts = new Map<
        Context<unknown>,
        { deps: Set<Vnode>; value: unknown }
      >(vnode.contexts).set(Context as Context<unknown>, context);
      return context;
    });

    if (value !== context.value) {
      context.value = value;
      for (const dep of context.deps) {
        dep.state = 1;
        let { parent } = dep;
        while (parent && parent !== vnode && !parent.state) {
          parent.state = 2;
          ({ parent } = parent);
        }
      }
    }

    return children;
  };

  Context.value = value;

  return Context;
};

const createNode = (
  type: Type,
  props: unknown,
  parentNode: ParentNode
): Element | Text | null => {
  if (isFunction(type) || type === emptyType) return null;

  if (type === textType) {
    return parentNode.ownerDocument.createTextNode(props as string);
  }

  return parentNode.ownerDocument.createElementNS(
    type === 'svg'
      ? svgNs
      : 'namespaceURI' in parentNode
        ? parentNode.namespaceURI
        : parentNode.host.namespaceURI,
    type as string
  );
};

let currentVnode: Vnode | null = null;

let effectIndex = 0;

let refIndex = 0;

export const useRef = <T>(initial: T | (() => T)): Ref<T> => {
  const vnode = currentVnode as Vnode;
  vnode.refs ??= [];
  let ref = vnode.refs[refIndex++] as Ref<T> | undefined;
  if (!ref) {
    ref = { current: isFunction(initial) ? initial() : initial };
    vnode.refs.push(ref);
  }
  return ref;
};

const depsChanged = (before: unknown[], after: unknown[]) => {
  if (before === after) return false;

  let { length } = before;
  if (length !== after.length) return true;

  while (length--) if (before[length] !== after[length]) return true;

  return false;
};

export const useEffect = (fn: AfterEffect, deps?: unknown[]) => {
  const vnode = currentVnode as Vnode;
  vnode.effects ??= [];
  const effect = vnode.effects[effectIndex++];
  if (!effect) vnode.effects.push({ before: undefined, after: fn, deps });
  else if (!effect.deps || !deps || depsChanged(effect.deps, deps)) {
    effect.after = fn;
    effect.deps = deps;
  }
};

export const useMemo = <T>(
  fn: (...args: unknown[]) => T,
  deps: unknown[] = emptyArray
): T => {
  const ref = useRef(() => ({ value: fn(), deps }));
  if (depsChanged(ref.current.deps, deps)) {
    ref.current.value = fn();
    ref.current.deps = deps;
  }
  return ref.current.value;
};

const batchComparator = (a: Vnode, b: Vnode) => {
  while (a.depth > b.depth) {
    a = a.parent as Vnode;
    if (a === b) return 1;
  }

  while (b.depth > a.depth) {
    b = b.parent as Vnode;
    if (b === a) return -1;
  }

  while (a.parent !== b.parent) {
    a = a.parent as Vnode;
    b = b.parent as Vnode;
  }

  return a.index - b.index;
};

const queueUpdate = (vnode: Vnode) => {
  if (vnode.state === 3) return;

  const { queues } = vnode;
  const { updates } = queues;

  if (updates.size === 0) {
    queueMicrotask(() => {
      const batch = [...updates].sort(batchComparator);
      updates.clear();
      for (const vnode of batch) if (vnode.state === 1) update(vnode);
      flush(queues);
    });
  }
  updates.add(vnode);
  vnode.state = 1;
};

export const useState = <T>(initial: T | (() => T)): State<T> => {
  const vnode = currentVnode as Vnode;
  const state = useMemo((): State<T> => [
    isFunction(initial) ? initial() : initial,
    maybeValue => {
      const value = isFunction(maybeValue) ? maybeValue(state[0]) : maybeValue;
      if (value !== state[0]) {
        state[0] = value;
        queueUpdate(vnode);
      }
      return value;
    }
  ]);
  return state;
};

export const useCallback = <T extends AnyFunction>(fn: T): T => {
  const ref = useRef(() => fn);
  ref.current = fn;
  return useMemo(() => ((...args: unknown[]) => ref.current(...args)) as T);
};

export const useContext = <T extends Context<any>>(Context: T): T['value'] => {
  const vnode = currentVnode as Vnode;

  const context = vnode.contexts?.get(Context as Context<unknown>);

  useEffect(() => {
    if (!context) return;

    context.deps.add(vnode);
    return () => context.deps.delete(vnode);
  }, [context, vnode]);

  return (context ?? Context).value as T['value'];
};

const getDefs = (vnode: Vnode): Children => {
  const { props, type } = vnode;
  let { children } = props;
  if (isFunction(type)) {
    const prevCurrentVnode = currentVnode;
    const prevEffectIndex = effectIndex;
    const prevRefIndex = refIndex;
    currentVnode = vnode;
    effectIndex = 0;
    refIndex = 0;
    try {
      children = type(props) as Children;
      currentVnode = prevCurrentVnode;
      effectIndex = prevEffectIndex;
      refIndex = prevRefIndex;
    } catch (exception) {
      children = null;
      currentVnode = prevCurrentVnode;
      effectIndex = prevEffectIndex;
      refIndex = prevRefIndex;
      vnode.catch(exception);
    }
  }

  return children;
};

const normalizeDef = (def: unknown): Def =>
  Array.isArray(def)
    ? jsx(Fragment, { children: def })
    : isObject(def) &&
        (typeof def.type === 'string' || isFunction(def.type)) &&
        isObject(def.props) &&
        'key' in def
      ? (def as Def)
      : isEmpty(def)
        ? emptyDef
        : jsx(textType, def as never);

const isSimpleProperty = (node: Element | Text, key: string) => {
  if (!(key in node)) return false;

  const value = node[key as keyof typeof node];
  return value == null || !isObject(value);
};

const updateNode = (node: Element | Text, prev: Props, next: Props) => {
  // Element.prototype.TEXT_NODE
  if (node.nodeType === 3) {
    (node as Text).nodeValue = next as unknown as string;
    return;
  }

  for (const key in prev) {
    if (key === 'children' || key in next) continue;

    if (key === 'ref') {
      if (prev.ref) prev.ref.current = null;
      // @ts-expect-error assignment of a readonly property would fail
    } else if (isSimpleProperty(node, key)) node[key] = '';
    else (node as Element).removeAttribute(key);
  }

  for (const key in next) {
    if (key === 'children') continue;

    const value = next[key];
    if (prev[key] === value) continue;

    if (key === 'ref') {
      if (prev.ref) prev.ref.current = null;
      if (next.ref) next.ref.current = node;
    } else if (key === 'style' && isObject(value)) {
      const { style } = node as HTMLElement | SVGElement;
      const prevStyle = (
        isObject(prev[key]) ? prev[key] : emptyObject
      ) as Partial<CSSStyleDeclaration>;
      const nextStyle = value as Partial<CSSStyleDeclaration>;
      for (const prop in prevStyle) if (!(prop in nextStyle)) style[prop] = '';
      for (const prop in nextStyle) style[prop] = nextStyle[prop] ?? '';
      // @ts-expect-error assignment of a readonly property would fail
    } else if (isSimpleProperty(node, key)) node[key] = value ?? '';
    else if (value != null)
      (node as Element).setAttribute(key, value as string);
    else (node as Element).removeAttribute(key);
  }
};

const updateChild = (vnode: Vnode) => {
  let { child, state } = vnode;
  if (state === 1) update(vnode);
  else if (state === 2) {
    vnode.state = 0;
    for (; child; child = child.sibling) updateChild(child);
  }
};

const update = (vnode: Vnode) => {
  const { depth, queues } = vnode;
  const { afterEffects, inserts, nodeUpdates } = queues;

  let oldChild = vnode.child;
  let oldChildren: Map<unknown, Vnode> | undefined;
  const parentNode = (vnode.node ?? vnode.parentNode) as ParentNode;
  const defs = getDefs(vnode);
  const defsIsArray = Array.isArray(defs);
  const defsLength = defsIsArray ? defs.length : isEmpty(defs) ? 0 : 1;

  if (vnode.effects) {
    try {
      for (const effect of vnode.effects) {
        if (effect.after && effect.before) {
          effect.before();
          effect.before = undefined;
        }
      }
    } catch (exception) {
      vnode.catch(exception);
    }
  }

  vnode.state = 0;
  vnode.child = null;
  let prevNode = vnode.node ? null : vnode.prevNode;
  for (let i = 0, prevChild: Vnode | null = null; i < defsLength; ++i) {
    const { type, props, key = i } = normalizeDef(defsIsArray ? defs[i] : defs);
    let child: Vnode | null | undefined = oldChild;
    if (child?.key !== key) {
      if (!oldChildren) {
        oldChildren = new Map();
        for (; child; child = child.sibling) oldChildren.set(child.key, child);
      }
      child = oldChildren.get(key);
    }
    let prevProps: Props | null = null;
    let needsInsert = false;
    if (child?.type === type) {
      if (child === oldChild) oldChild = child.sibling;
      oldChildren?.delete(key);
      child.index = i;
      child.sibling = null;
      if (!isFunction(type) || !type.memo?.(child.props, props)) {
        if (child.props !== props) {
          if (child.node) prevProps = child.props;
          child.props = props;
        }
        if (type !== textType) child.state = 1;
      }
      if (
        child.parentNode === vnode.node &&
        child.lastNode &&
        child.prevNode !== prevNode
      ) {
        needsInsert = true;
      }
    } else {
      try {
        child = {
          catch: vnode.catch,
          child: null,
          contexts: vnode.contexts,
          depth: depth + 1,
          effects: null,
          index: i,
          key,
          lastNode: null,
          node: createNode(type, props, parentNode),
          parent: vnode,
          parentNode,
          prevNode,
          props,
          queues,
          refs: null,
          sibling: null,
          state: 1,
          type
        };
      } catch (exception) {
        vnode.catch(exception);
        continue;
      }
      if (child.node) needsInsert = true;
    }

    child.prevNode = prevNode;
    if (prevChild) prevChild.sibling = child;
    else vnode.child = child;
    if (child.state) updateChild(child);
    if (prevProps != null) nodeUpdates.push(child, prevProps);
    if (needsInsert) inserts.push(child);
    if (child.lastNode) prevNode = child.lastNode;
    prevChild = child;
  }
  vnode.lastNode = vnode.node ?? prevNode ?? null;

  if (oldChildren) {
    for (const oldChild of oldChildren.values()) remove(oldChild);
  } else for (; oldChild; oldChild = oldChild.sibling) remove(oldChild);

  if (vnode.effects) afterEffects.push(vnode);
};

const remove = (vnode: Vnode, removeNode = true) => {
  vnode.state = 3;

  let { effects, child, props, node } = vnode;

  if (effects) {
    try {
      for (const effect of effects) {
        if (effect.before) {
          effect.before();
          effect.before = undefined;
        }
      }
    } catch (exception) {
      vnode.catch(exception);
    }
  }

  const removeChildNode = removeNode && !node;

  for (; child; child = child.sibling) remove(child, removeChildNode);

  if (node) {
    if (props.ref) props.ref.current = null;
    if (removeNode) vnode.queues.removes.push(node);
  }
};

const flush = (queues: Queues) => {
  const { afterEffects, inserts, nodeUpdates, removes } = queues;

  queues.afterEffects = [];
  queues.inserts = [];
  queues.nodeUpdates = [];
  queues.removes = [];

  for (const node of removes) node.remove();

  for (const vnode of inserts) {
    const { parentNode, prevNode, props } = vnode;
    const before = prevNode ? prevNode.nextSibling : parentNode.firstChild;
    for (let child: Vnode | null = vnode; child;) {
      const { node } = child;
      if (node) {
        if (!node.parentNode) {
          updateNode(node, emptyObject, props);
          parentNode.insertBefore(node, before);
          break;
        }

        if (node === before || node.nextSibling === before) break;

        parentNode[moveBefore](node, before);

        if (child === vnode) break;
      }

      if (child.child && !node) child = child.child;
      else if (child.sibling) child = child.sibling;
      else {
        while (child !== vnode && child.parent && !child.sibling) {
          child = child.parent;
        }

        if (child === vnode) break;

        child = child.sibling;
      }
    }
  }

  for (let i = 0; i < nodeUpdates.length; i += 2) {
    const { node, props } = nodeUpdates[i] as Vnode;
    updateNode(node as Element | Text, nodeUpdates[i + 1] as Props, props);
  }

  for (const vnode of afterEffects) {
    try {
      for (const effect of vnode.effects as Effect[]) {
        if (effect.after) {
          effect.before = effect.after();
          effect.after = undefined;
        }
      }
    } catch (exception) {
      vnode.catch(exception);
    }
  }
};

export const createRender = (parentNode: ParentNode) => {
  const vnode: Vnode = {
    catch: defaultCatch,
    child: null,
    contexts: null,
    depth: 0,
    effects: null,
    index: 0,
    key: 0,
    lastNode: null,
    node: null,
    parent: null,
    parentNode,
    prevNode: parentNode.lastChild as Element,
    props: { children: undefined },
    queues: {
      afterEffects: [],
      inserts: [],
      nodeUpdates: [],
      removes: [],
      updates: new Set()
    },
    refs: null,
    sibling: null,
    state: 1,
    type: Fragment
  };

  return (children?: Children) => {
    vnode.props.children = children;
    update(vnode);
    flush(vnode.queues);
  };
};
