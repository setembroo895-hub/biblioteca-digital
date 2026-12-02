const listeners = new Set();

/** Registra um ouvinte e devolve a função que cancela a inscrição. */
export function subscribe(callback) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

/** Publica uma atividade para todos os componentes inscritos. */
export function emit(event) {
  listeners.forEach((callback) => callback(event));
}
