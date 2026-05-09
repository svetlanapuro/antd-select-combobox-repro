import { Select } from 'antd';
import { useEffect, useState } from 'react';
import 'antd/dist/reset.css';

const options = [
  { value: 'first', label: 'First option' },
  { value: 'second', label: 'Second option' },
];

export function App() {
  const [selectInputHtml, setSelectInputHtml] = useState('');

  useEffect(() => {
    const input = document.querySelector<HTMLInputElement>('input[role="combobox"]');
    setSelectInputHtml(input?.outerHTML ?? 'Combobox input not found');
  }, []);

  return (
    <main style={{ maxWidth: 520, margin: '48px auto', fontFamily: 'sans-serif' }}>
      <h1>Ant Design Select combobox markup repro</h1>
      <p>
        The generated Select input markup is printed below, so the issue can be checked without opening DevTools.
      </p>
      <Select aria-label="Example select" defaultValue="first" options={options} style={{ width: 240 }} />

      <section style={{ marginTop: 32 }}>
        <h2>Rendered Select input</h2>
        <pre
          style={{
            background: '#f6f8fa',
            border: '1px solid #d0d7de',
            borderRadius: 6,
            overflowX: 'auto',
            padding: 16,
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
          }}
        >
          {selectInputHtml}
        </pre>
      </section>
    </main>
  );
}
