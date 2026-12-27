import React from 'react';

/**
 * Visual markup from the approved prototype is an immutable layout template.
 * Stateful React components own its interactive slots and input attributes.
 * No direct element mutation, innerHTML, or imperative event binding.
 */
export function RenderTree({ tree, slots = {}, attributes = {}, decorate }) {
  const render = (node, key = undefined) => {
    if (node == null || typeof node === 'boolean') return null;
    if (typeof node === 'string' || typeof node === 'number') return node;
    if (Array.isArray(node)) return node.map((child, i) => render(child, i));
    const source = node.props || {};
    const id = source.id;
    const dynamic = (id && attributes[id]) || {};
    let props = { ...source, ...dynamic, key };
    if (decorate) props = decorate(node, props) || props;
    if (props.autoComplete === undefined && props.autocomplete !== undefined) {
      props.autoComplete = props.autocomplete;
      delete props.autocomplete;
    }
    const customChildren = (id && Object.hasOwn(slots, id)) ? slots[id] : undefined;
    const children = customChildren !== undefined ? customChildren : (node.children || []).map((child, i) => render(child, i));
    if (node.tag === 'textarea') {
      if (props.value === undefined && props.defaultValue === undefined) props.defaultValue = '';
      return React.createElement(node.tag, props);
    }
    const list = Array.isArray(children) ? children : [children];
    return React.createElement(node.tag, props, ...list);
  };
  return render(tree);
}

export function Icon({ name, className = 'icon small' }) {
  return <svg className={className} aria-hidden="true"><use href={`#ic-${name}`} /></svg>;
}
