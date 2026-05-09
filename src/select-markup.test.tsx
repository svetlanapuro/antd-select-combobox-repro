import { render } from '@testing-library/react';
import { Select } from 'antd';
import { describe, expect, it } from 'vitest';
import { App } from './App';

describe('Ant Design Select markup', () => {
  it('renders input type="search" with role="combobox" and no list attribute', () => {
    const { container } = render(
      <Select
        aria-label="Example select"
        defaultValue="first"
        options={[
          { value: 'first', label: 'First option' },
          { value: 'second', label: 'Second option' },
        ]}
      />,
    );

    const input = container.querySelector<HTMLInputElement>('input[role="combobox"]');

    expect(input).not.toBeNull();
    expect(input?.getAttribute('type')).toBe('search');
    expect(input?.hasAttribute('list')).toBe(false);
    expect(input?.outerHTML).toContain('role="combobox"');
  });

  it('prints the generated Select input markup on the page', () => {
    const { getByText } = render(<App />);

    expect(getByText('Rendered Select input')).not.toBeNull();
    expect(getByText(/type="search"/)).not.toBeNull();
    expect(getByText(/role="combobox"/)).not.toBeNull();
  });
});
