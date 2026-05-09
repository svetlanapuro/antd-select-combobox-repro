# Ant Design Select combobox markup repro

This is a minimal reproduction for [`ant-design/ant-design#57904`](https://github.com/ant-design/ant-design/issues/57904).

## Reproduce

```sh
npm install
npm test
```

The test renders a plain `Select` and confirms that the internal input is:

```html
<input type="search" role="combobox" ...>
```

without a `list` attribute.

To inspect manually:

```sh
npm run dev
```

Open the local Vite URL. The page prints the generated Select input markup under
`Rendered Select input`, so DevTools are optional.

## Versions

- `antd`: `6.3.7`
- `react`: `19.2.0`
- `react-dom`: `19.2.0`
- `vite`: `7.1.12`
