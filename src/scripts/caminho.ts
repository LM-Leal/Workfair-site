/** Monta um caminho interno respeitando o base path (demo ou site oficial). */
export function caminho(destino = ''): string {
  const raiz = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${raiz}/${destino}`;
}
