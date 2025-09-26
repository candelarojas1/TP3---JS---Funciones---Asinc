// 1) sumUnique
function sumUnique(nums) {
  const unique = new Set();
  for (const n of nums) {
    if (Number.isFinite(n)) unique.add(n);
  }
  return [...unique].reduce((a, b) => a + b, 0);
}
console.log(sumUnique([1, '2', 2, 3, 'a'])); // 6

// 2) pick
function pick(obj, keys) {
  const result = {};
  for (const k of keys) {
    if (Object.prototype.hasOwnProperty.call(obj, k)) {
      result[k] = obj[k];
    }
  }
  return result;
}
console.log(pick({ a: 1, b: 2, c: 3 }, ['a', 'c', 'z'])); // {a:1, c:3}

// 3) groupBy
function groupBy(list, keyOrFn) {
  const result = {};
  for (const item of list) {
    const key = typeof keyOrFn === 'function' ? keyOrFn(item) : item[keyOrFn];
    if (!result[key]) result[key] = [];
    result[key].push(item);
  }
  return result;
}
console.log(groupBy([6, 7, 8, 9], n => (n % 2 ? 'impar' : 'par')));
// {par:[6,8], impar:[7,9]}

// 4) sortByMany
function sortByMany(list, specs) {
  return [...list].sort((a, b) => {
    for (const { key, dir } of specs) {
      if (a[key] < b[key]) return dir === 'asc' ? -1 : 1;
      if (a[key] > b[key]) return dir === 'asc' ? 1 : -1;
    }
    return 0;
  });
}
console.log(
  sortByMany(
    [
      { lastName: 'Z', age: 20 },
      { lastName: 'A', age: 30 },
      { lastName: 'A', age: 25 },
    ],
    [{ key: 'lastName', dir: 'asc' }, { key: 'age', dir: 'desc' }]
  )
);
// [{lastName:'A', age:30}, {lastName:'A', age:25}, {lastName:'Z', age:20}]

// 5) deepEqual
function deepEqual(a, b) {
  if (a === b) return true;
  if (a === null || b === null) return false;
  if (typeof a !== 'object' || typeof b !== 'object') return false;

  const aKeys = Object.keys(a);
  const bKeys = Object.keys(b);
  if (aKeys.length !== bKeys.length) return false;

  for (const k of aKeys) {
    if (!bKeys.includes(k) || !deepEqual(a[k], b[k])) return false;
  }
  return true;
}
console.log(deepEqual({ x: [1, 2] }, { x: [1, 2] })); // true

// 6) isBalanced
function isBalanced(s) {
  const stack = [];
  const pairs = { ')': '(', ']': '[', '}': '{' };
  for (const ch of s) {
    if ('([{'.includes(ch)) stack.push(ch);
    else if (')]}'.includes(ch)) {
      if (stack.pop() !== pairs[ch]) return false;
    }
  }
  return stack.length === 0;
}
console.log(isBalanced('([{}])')); // true

// 7) wordFreq
function wordFreq(text) {
  const map = new Map();
  const words = text
    .toLowerCase()
    .replace(/[.,:;!?]/g, '')
    .split(/\s+/)
    .filter(Boolean);
  for (const w of words) {
    map.set(w, (map.get(w) || 0) + 1);
  }
  return map;
}
console.log(wordFreq('Hola, hola! chau.')); // Map { 'hola' => 2, 'chau' => 1 }

// 9) debounce
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}
const debounced = debounce((x) => console.log('Debounced:', x), 200);
debounced('Test'); // Solo se ejecuta si no se vuelve a llamar en <200ms

// 10A) withTimeout
function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Timeout')), ms)
    ),
  ]);
}
// 10B) allSettledLite
function allSettledLite(promises) {
  return Promise.all(
    promises.map((p) =>
      Promise.resolve(p).then(
        (value) => ({ status: 'fulfilled', value }),
        (reason) => ({ status: 'rejected', reason })
      )
    )
  );
}
withTimeout(new Promise((res) => setTimeout(() => res('ok'), 50)), 100)
  .then((v) => console.log(v)) // ok
  .catch((e) => console.log(e.message));

allSettledLite([
  Promise.resolve(1),
  Promise.reject('fail'),
]).then((res) => console.log(res));
// [{status:'fulfilled', value:1}, {status:'rejected', reason:'fail'}]
