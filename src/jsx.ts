import type { Component, Def, Key, Props, TagName } from './index.ts';

type Attributes = { key?: Key };

type Elements = { [T in TagName]: Attributes & Props<T> };

export namespace JSX {
  export interface Element extends Def {}
  export interface ElementChildrenAttribute {
    children: unknown;
  }
  export type ElementType = Component | string;
  export interface IntrinsicAttributes extends Attributes {}
  export interface IntrinsicElements extends Elements {}
}
