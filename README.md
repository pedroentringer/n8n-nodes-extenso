# n8n-nodes-extenso

Community node for n8n that wraps [`extenso`](https://github.com/lusofonia/extenso.js).

It receives `number` and `options`, calls `extenso(number, options)`, and writes the result to an output field.

## Installation

In n8n self-hosted:

1. Go to **Settings → Community Nodes**
2. Install:

```txt
n8n-nodes-extenso
```

Or install manually in your n8n custom nodes directory:

```bash
npm install n8n-nodes-extenso
```

Restart n8n after installation.

## Usage

Add the **Extenso** node and configure:

- **Number**: the numeric value or expression, for example `{{$json.value}}`
- **Options**: JSON passed directly to `extenso`

Example options:

```json
{
  "mode": "currency",
  "currency": {
    "code": "BRL"
  }
}
```

Example input:

```json
{
  "value": 1234.56
}
```

Example output:

```json
{
  "text": "mil duzentos e trinta e quatro reais e cinquenta e seis centavos"
}
```

## Development

```bash
npm install
npm run build
```

## License

MIT
