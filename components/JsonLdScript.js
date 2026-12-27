export default function JsonLdScript({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/* items: [name, path] from the homepage down to the page itself */
export function breadcrumb(items) {
  const base = 'https://praxis-altstetten.ch';
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${base}${items.at(-1)[1]}#breadcrumb`,
    itemListElement: items.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: `${base}${path}`,
    })),
  };
}
