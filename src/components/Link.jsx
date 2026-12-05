import { navigate } from "../router";

// A normal link that the router takes over. Middle click and "open in new tab" still work.
export function Link({ href, onGo, children, ...rest }) {
  const click = (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onGo?.();
    navigate(href);
  };
  return <a href={href} onClick={click} {...rest}>{children}</a>;
}
