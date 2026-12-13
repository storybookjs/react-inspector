import React from 'react';
import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { DOMInspector } from './DOMInspector';

describe('DOMInspector Shadow DOM', () => {
  it('renders the shadow root and its children under the host', () => {
    const host = document.createElement('div');
    const shadowRoot = host.attachShadow({ mode: 'open' });
    const span = document.createElement('span');
    span.textContent = 'inside shadow';
    shadowRoot.appendChild(span);

    const { container } = render(<DOMInspector data={host} expandLevel={3} />);

    expect(container.textContent).toContain('#shadow-root (open)');
    expect(container.textContent).toContain('SPAN');
    expect(container.textContent).toContain('inside shadow');
  });

  it('renders light-DOM children alongside the shadow root', () => {
    const host = document.createElement('div');
    host.attachShadow({ mode: 'open' }).innerHTML = '<p>shadow</p>';
    host.innerHTML = '<em>light</em>';

    const { container } = render(<DOMInspector data={host} expandLevel={3} />);

    expect(container.textContent).toContain('#shadow-root (open)');
    expect(container.textContent).toContain('light');
  });

  it('does not break for elements without a shadow root', () => {
    const div = document.createElement('div');
    div.innerHTML = '<span>plain</span>';

    const { container } = render(<DOMInspector data={div} expandLevel={2} />);

    expect(container.textContent).toContain('plain');
    expect(container.textContent).not.toContain('#shadow-root');
  });
});
