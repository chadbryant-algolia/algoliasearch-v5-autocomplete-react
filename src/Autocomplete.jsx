// Autocomplete.jsx
import React, { useRef, useEffect, createElement, Fragment } from 'react';
import { createRoot } from 'react-dom/client';
import { autocomplete } from '@algolia/autocomplete-js';
import "@algolia/autocomplete-theme-classic";

export function Autocomplete(props) {
  const containerRef = useRef(null);

  // This holds the root for mounting the panel (dropdown) content
  const panelRootRef = useRef(null);
  // We also track which "root" instance is in use
  const rootRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) {
      return;
    }

    const search = autocomplete({
      container: containerRef.current,
      // Tell Autocomplete how to use React's createElement & Fragment, but override its render function
      renderer: {
        createElement,
        Fragment,
        // No-op render here so internal attempts don’t conflict
        render: () => {},
      },
      render({ children }, root) {
        // This is the custom render logic for the panel
        // Only create a React root if needed or changed
        if (!panelRootRef.current || rootRef.current !== root) {
          rootRef.current = root;
          panelRootRef.current?.unmount();
          panelRootRef.current = createRoot(root);
        }
        panelRootRef.current.render(children);
      },
      ...props,
    });

    return () => {
      search.destroy();
      panelRootRef.current?.unmount();
    };
  }, [props]);

  return <div ref={containerRef} />;
}
