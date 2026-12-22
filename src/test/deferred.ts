/** Una promesa que la prueba suelta cuando quiere: detiene una respuesta sin esperas fijas. */
export function deferred() {
  let resolve: () => void = () => undefined;
  const promise = new Promise<void>((done) => {
    resolve = done;
  });
  return { promise, resolve };
}
