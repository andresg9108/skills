import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <>
      <p aria-live="polite">Clics: {count}</p>
      <button type="button" onClick={() => setCount((value) => value + 1)}>Sumar un clic</button>
    </>
  );
}
