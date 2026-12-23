import type { APIRoute } from 'astro';
import { experience, services, showServicePages, site } from '../content/site';

// Plain-text summary for AI crawlers (https://llmstxt.org). Built from site.ts so it never drifts.
const real = (line: string) => !line.startsWith('[') && !/\[[^\]]*\]/.test(line);

export const GET: APIRoute = ({ site: url }) => {
  const base = url?.href.replace(/\/$/, '') ?? '';
  const body = [
    `# ${site.name}`,
    '',
    `> ${site.summary}`,
    '',
    `${site.name} is a ${site.role} based in ${site.location}.`,
    ...site.about.map((p) => `\n${p}`),
    '',
    '## Capabilities',
    ...site.capabilities.map((c) => `- ${c.group}: ${c.items.join(', ')}`),
    '',
    '## Experience',
    ...experience.flatMap((job) => [
      `- ${job.role}, ${job.company} (${job.period}, ${job.location})`,
      ...job.highlights.filter(real).map((h) => `  - ${h}`),
    ]),
    '',
    '## Services',
    ...services.map((s) =>
      showServicePages ? `- [${s.title}](${base}/services/${s.slug}/): ${s.summary}` : `- ${s.title}: ${s.summary}`,
    ),
    '',
    '## Contact',
    `- Email: ${site.email}`,
    `- LinkedIn: ${site.linkedin}`,
    `- Website: ${base}/`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
