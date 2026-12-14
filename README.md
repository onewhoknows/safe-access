# @onewhoknows/safe-access

![Coverage](badges/coverage-total.svg)


Type-safe array and object access for TypeScript projects that enable `noUncheckedIndexedAccess` in their `tsconfig.json`

## Why

- `noUncheckedIndexedAccess` @ `tsconfig.json`:
    - Is a helpful flag b/c it forces us to acknowledge that `users[0]` and `record["key"]` might be `undefined`
    - Produces a lot of `| undefined` noise at call sites where the value is guaranteed
- `@onewhoknows/safe-access` gives us:
    - Type safe convenience
    - A runtime `RangeError` if our assumption is wrong

```ts
// Without safe-access
const user = users[0]
if (user === undefined) throw new RangeError('missing') // boilerplate
console.log(user.name)

// With safe-access
const { name } = safeArrayAccess(users, 0) // typed as User
console.log(name)
```

## Install

```bash
npm i github:onewhoknows/safe-access#<commit-hash>
```

## Usage

### `safeArrayAccess(arr, i)`

```ts
import { safeArrayAccess } from '@onewhoknows/safe-access'

for (let i = 0; i < profiles.length; i++) {
  const { id, firstName, lastName } = safeArrayAccess(profiles, i)
}
```
- Returns `arr[i]` typed as `T`
- Throws `RangeError` if the index is out of bounds or the value is `undefined`
- **Use it** when you want the index *and* a guaranteed value.
- **Don't use it** if the array legitimately contains `undefined`.
- If you only need each item, prefer `for...of` — no `| undefined` there.

### `safeObjectAccess(rec, key)`


```ts
import { safeObjectAccess } from '@onewhoknows/safe-access'

const tags = [...safeObjectAccess(tagsById, columnId)]
```
- Returns `rec[key]` typed as `V`
- Throws `RangeError` if the key is missing or the value is `undefined`
- **Use it** when a missing key indicates a bug — e.g. indexing a `Record<ColumnId, Row[]>` where every ID should be present.
- **Don't use it** if the record legitimately maps keys to `undefined`. The function distinguishes "missing" from "present" by *value*, not by key presence — a key explicitly set to `undefined` will also throw. If you need that distinction, use `key in rec`.
