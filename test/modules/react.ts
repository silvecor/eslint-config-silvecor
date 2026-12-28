import type { Sample } from '../helpers';

export default [
  {
    filename: 'example.tsx',
    options: { react: true },
    source: `import { useContext, useState } from 'react';

export const value = 1;

export function App({ context, items }) {
  const [count, updateCount] = useState(0);
  items.push('a');
  const current = useContext(context);

  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
      {items.map(item => <li>{item}</li>)}
      <img src="logo.png" />
      <button onClick={() => updateCount(count + 1)}>
        {value}
        {current}
      </button>
    </ul>
  );
}
`,
    after: `import { useContext, useState } from 'react';

export const value = 1;

export function App({ context, items }) {
  const [count, updateCount] = useState(0);
  items.push('a');
  const current = useContext(context);

  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
      {items.map(item => <li>{item}</li>)}
      <img src='logo.png' />
      <button onClick={() => updateCount(count + 1)}>
        {value}
        {current}
      </button>
    </ul>
  );
}
`,
    problems: [
      { rule: 'react-refresh/only-export-components', severity: 'warn' },
      { rule: 'react/use-state', severity: 'warn' },
      { rule: 'react/immutability', severity: 'error' },
      { rule: 'react/no-use-context', severity: 'warn' },
      { rule: 'react/no-array-index-key', severity: 'error' },
      { rule: 'react/no-missing-key', severity: 'error' },
      { rule: 'jsx-a11y/alt-text', severity: 'warn' },
      { rule: 'react/dom-no-missing-button-type', severity: 'error' },
    ],
  },
  {
    filename: 'a11y.tsx',
    options: { react: true },
    source: `export function Form() {
  return (
    <form>
      <label>Name</label>
      <input autoFocus autoComplete='invalid' />
      <button type='button' accessKey='a' tabIndex={1}>Submit</button>
      <div role='checkbox' aria-hidden='yes' />
      <marquee>Sale</marquee>
      <a>link</a>
      <iframe src='https://example.com' sandbox='allow-scripts' />
    </form>
  );
}
`,
    problems: [
      { rule: 'jsx-a11y/label-has-associated-control', severity: 'warn' },
      { rule: 'jsx-a11y/autocomplete-valid', severity: 'warn' },
      { rule: 'jsx-a11y/no-autofocus', severity: 'warn' },
      { rule: 'jsx-a11y/no-access-key', severity: 'error' },
      { rule: 'jsx-a11y/tabindex-no-positive', severity: 'error' },
      { rule: 'jsx-a11y/role-has-required-aria-props', severity: 'warn' },
      { rule: 'jsx-a11y/aria-proptypes', severity: 'warn' },
      { rule: 'jsx-a11y/no-distracting-elements', severity: 'error' },
      { rule: 'jsx-a11y/anchor-is-valid', severity: 'warn' },
      { rule: 'jsx-a11y/iframe-has-title', severity: 'warn' },
    ],
  },
] satisfies Sample[];
