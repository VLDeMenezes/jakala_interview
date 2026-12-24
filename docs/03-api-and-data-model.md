# API and Data Model

## API base URL

`https://dulces-petalos.jakala.es/`

## Endpoints

| Purpose | Method | Path |
| --- | --- | --- |
| List products | GET | `/api/v1/product` |
| Get product detail | GET | `/api/v1/product/:id` |

## Product contract

The product object returned by both endpoints has the following shape:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique product identifier used by the detail endpoint. |
| `name` | `string` | Yes | Common product name. |
| `binomialName` | `string` | Yes | Scientific or binomial name. |
| `price` | `number` | Yes | Product price. The API returns a decimal number. |
| `imgUrl` | `string` | Yes | Absolute URL for the product image. |
| `wateringsPerWeek` | `number` | Yes | Recommended waterings per week. |
| `fertilizerType` | `string` | Yes | Fertilizer type recommended for the product. |
| `heightInCm` | `number` | Yes | Product height in centimeters. |

### TypeScript representation

```ts
export interface Product {
  id: string;
  name: string;
  binomialName: string;
  price: number;
  imgUrl: string;
  wateringsPerWeek: number;
  fertilizerType: string;
  heightInCm: number;
}
```

### Product listing response

`GET /api/v1/product` returns an array of products:

```json
[
  {
    "id": "ZmGrkLRPXOTpxsU4jjAcv",
    "name": "Orquídea",
    "binomialName": "Ophrys tenthredinifera",
    "price": 4.95,
    "imgUrl": "https://dulces-petalos.jakala.es/images/ophrysTenthredinifera.jpeg",
    "wateringsPerWeek": 1,
    "fertilizerType": "phosphorus",
    "heightInCm": 30
  }
]
```

### Product detail response

`GET /api/v1/product/:id` returns one product with the same contract:

```json
{
  "id": "ZmGrkLRPXOTpxsU4jjAcv",
  "name": "Orquídea",
  "binomialName": "Ophrys tenthredinifera",
  "price": 4.95,
  "imgUrl": "https://dulces-petalos.jakala.es/images/ophrysTenthredinifera.jpeg",
  "wateringsPerWeek": 1,
  "fertilizerType": "phosphorus",
  "heightInCm": 30
}
```

## Integration rules

- API calls must be isolated behind a data-access boundary.
- Request failures must be represented as explicit UI states.
- Transport response types must be defined once and mapped to application-facing types when needed.
- Query keys must be stable and include the product identifier for detail queries.

## Contract boundaries and assumptions

- Search is a client-side catalog filter in the initial phase; no search endpoint is defined.
- No pagination contract has been provided for the product listing.
- Error response format and HTTP status behavior still need to be verified before implementation.
- The API returns an absolute image URL. The UI must still provide an accessible alternative when an image cannot be loaded.
