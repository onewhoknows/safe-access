# @onewhoknows/safe-access


[![Coverage](vitest/badge.svg)]()


- `noUncheckedIndexedAccess` in `tsconfig.json` appends `| undefined` when we do `array[i]` or `obj[key]`
- `@onewhoknows/safe-access` removes the appended  `| undefined`


## What `noUncheckedIndexedAccess` does in `tsconfig.json`
- In `tsconfig.json`, enabling `"noUncheckedIndexedAccess": true` tells TypeScript that accessing an array by index (`arr[i]`) or a `Record<K, V>` by key (`record[key]`) may produce `undefined` at runtime, so TypeScript appends `| undefined` to the inferred type:
  ```json
  {
    "compilerOptions": {
      "strict": true,
      "noUncheckedIndexedAccess": true
    }
  }
  ```
- That extra `| undefined` catches bugs when out-of-bounds indexes or missing keys happen, but it also adds friction when we know an entry is present
- This friction is developers needing to add repetitive `if (x === undefined)` guards or `!` non-null assertions to their code, to calm ts errors
- `@onewhoknows/safe-access` removes the additional `| undefined`, narrows the return type back to `T` or `V` and throws a `RangeError` at runtime if the assumption (this key/index is valid) is wrong


## Examples
- Without `@onewhoknows/safe-access`:
  ```ts
  for (let i = 0; i < profiles.length; i++) {
    const profile = profiles[i]

    if (!profile) { // w/o this if statement, ts will error below
      throw new RangeError('But we know profiles is populated')
    }

    console.log(`${i}: ${profile.firstName} ${profile.lastName}`)
  }
  ```
- With `@onewhoknows/safe-access`:
  ```ts
  for (let i = 0; i < profiles.length; i++) {
    const { firstName, lastName } = safeArrayAccess(profiles, i) // type-safe
    console.log(`${i}: ${firstName} ${lastName}`)
  }
  ```


## `safeArrayAccess(arr, index)`
- Accesses `arr[index]` with return type `T`
 - Throws a `RangeError` if `index` is out of bounds or the element is `undefined`
    ```ts
    import { safeArrayAccess } from '@onewhoknows/safe-access'

    const firstUser = safeArrayAccess(users, 0) // typed as User
    console.log(firstUser.name)
    ```
- **Use when:** You need the index alongside a guaranteed element (indexed loops, paired arrays, fixed positional slots).
- **Skip when:** You only iterate over items (use `for...of`—no `| undefined` noise) or an array legitimately contains `undefined` slots.


## `safeObjectAccess(record, key)`
- Accesses `record[key]` with return type `V`
- Throws a `RangeError` if the resolved value is `undefined`.
    ```ts
    import { safeObjectAccess } from '@onewhoknows/safe-access'

    const example = { foo: true, bar: false }
    const value = safeObjectAccess(example, 'foo') // typed as boolean
    ```
- **Use when:** A missing key means a bug
- **Skip when:** `undefined` is a valid value for an existing key


## TypeScript Requirements
- Requires TypeScript with `noUncheckedIndexedAccess` enabled in `tsconfig.json` (typically alongside `strict: true`) to get the full type-narrowing benefit.


## Install
- npm: `npm install @onewhoknows/safe-access`
- pnpm: `pnpm add @onewhoknows/safe-access`
- yarn: `yarn add @onewhoknows/safe-access`
- bun: `bun add @onewhoknows/safe-access`
- deno: `deno add npm:@onewhoknows/safe-access`


## License
- MIT
