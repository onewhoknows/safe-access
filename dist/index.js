// src/safeArrayAccess.ts
function safeArrayAccess(arr, i) {
  const v = arr[i];
  if (v === void 0) throw new RangeError(`index ${i} out of bounds`);
  return v;
}

// src/safeObjectAccess.ts
function safeObjectAccess(rec, key) {
  const v = rec[key];
  if (v === void 0) throw new RangeError(`missing key: ${String(key)}`);
  return v;
}
export {
  safeArrayAccess,
  safeObjectAccess
};
