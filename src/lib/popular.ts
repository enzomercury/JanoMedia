// «Lo más leído»: datos REALES de audiencia, obtenidos de GoatCounter al compilar.
// Solo funciona si se configuró el código de GoatCounter (Ajustes del sitio) y el
// secreto GOATCOUNTER_TOKEN en GitHub. Sin esos datos, la portada muestra en su lugar
// «Recomendadas por la redacción»: nunca se inventan cifras.
import { site } from './settings';
import { articleUrl, type Article } from './content';

export async function getMostRead(articles: Article[], limit = 5): Promise<Article[]> {
  const code = site.analytics.goatcounter_code;
  const token = process.env.GOATCOUNTER_TOKEN;
  if (!code || !token || !/^[a-z0-9-]+$/.test(code)) return [];
  try {
    const start = new Date(Date.now() - 7 * 864e5).toISOString().slice(0, 10);
    const res = await fetch(`https://${code}.goatcounter.com/api/v0/stats/hits?start=${start}&limit=50`, {
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { hits?: { path?: string; count?: number }[] };
    const byPath = new Map(articles.map((a) => [articleUrl(a), a]));
    return (data.hits ?? [])
      .filter((h) => h.path && byPath.has(h.path.endsWith('/') ? h.path : `${h.path}/`))
      .sort((a, b) => (b.count ?? 0) - (a.count ?? 0))
      .slice(0, limit)
      .map((h) => byPath.get(h.path!.endsWith('/') ? h.path! : `${h.path}/`)!);
  } catch (e) {
    console.warn(`[más leídas] No se pudieron obtener estadísticas de GoatCounter: ${(e as Error).message}`);
    return [];
  }
}
