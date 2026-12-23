import { PAGES, SITE, education, research, skills, social, work } from '../src/data/site.js'
import { execFileSync } from 'node:child_process'

const GTM_ID = 'GTM-KVGMK4NR'
const PERSON_ID = `${SITE.url}/#person`
const WEBSITE_ID = `${SITE.url}/#website`

const absolute = (path) => SITE.url + path
const OG_IMAGE = absolute('/og-image.jpg')
const escape = (text) => String(text).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`)
const toJson = (data) => JSON.stringify(data).replace(/</g, '\\u003c')

const currentJob = work.find((job) => job.current)

const PERSON = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: SITE.name,
  givenName: SITE.givenName,
  additionalName: SITE.additionalName,
  familyName: SITE.familyName,
  alternateName: SITE.alternateNames,
  jobTitle: SITE.role,
  description: SITE.summary,
  url: absolute('/'),
  image: absolute('/assets/profile.jpg'),
  email: `mailto:${SITE.email}`,
  nationality: { '@type': 'Country', name: SITE.location },
  knowsLanguage: SITE.languages,
  address: { '@type': 'PostalAddress', addressCountry: SITE.location },
  hasOccupation: [
    {
      '@type': 'Occupation',
      name: SITE.role,
      occupationLocation: { '@type': 'Country', name: SITE.location },
    },
    ...work.map((job) => ({
      '@type': 'Role',
      roleName: job.role,
      ...(job.startDate && { startDate: job.startDate }),
      ...(job.endDate && { endDate: job.endDate }),
      hasOccupation: {
        '@type': 'Occupation',
        name: job.role,
        occupationLocation: { '@type': 'Country', name: SITE.location },
      },
    })),
  ],
  alumniOf: education.map(({ name, website, schemaType }) => ({
    '@type': schemaType,
    name,
    url: website,
  })),
  hasCredential: education
    .filter((e) => e.schemaType === 'CollegeOrUniversity')
    .map(({ degree, name, website, period }) => ({
      '@type': 'EducationalOccupationalCredential',
      name: degree,
      credentialCategory: 'degree',
      dateCreated: period,
      recognizedBy: { '@type': 'CollegeOrUniversity', name, url: website },
    })),
  ...(currentJob && {
    worksFor: { '@type': 'Organization', name: currentJob.name, sameAs: currentJob.website },
  }),
  knowsAbout: [
    'Information Systems Security',
    ...skills.flatMap((group) => group.skills.map((skill) => skill.name)),
  ],
  sameAs: social.map((link) => link.url),
}

const WEBSITE = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: SITE.name,
  alternateName: SITE.alternateNames,
  url: absolute('/'),
  inLanguage: 'en',
  publisher: { '@id': PERSON_ID },
}

function lastUpdated(page) {
  const component =
    page.id === '404'
      ? 'src/pages/NotFound.jsx'
      : `src/pages/${page.id.charAt(0).toUpperCase()}${page.id.slice(1)}.jsx`
  try {
    const date = execFileSync('git', [
      'log', '-1', '--format=%cI', '--', component, 'src/data/site.js', 'src/components',
    ], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
    return date ? new Date(date).toISOString() : null
  } catch {
    return null
  }
}

function researchEntities(pageUrl) {
  return research.map((item) => ({
    '@type': item.schemaType || 'CreativeWork',
    '@id': `${pageUrl}#${item.id}`,
    name: item.title,
    ...(item.schemaType === 'ScholarlyArticle' && { headline: item.title }),
    description: item.summary,
    inLanguage: 'en',
    author: { '@id': PERSON_ID },
    ...(item.isoDate && { dateCreated: item.isoDate }),
    ...(item.institution && {
      sourceOrganization: {
        '@type': 'CollegeOrUniversity',
        name: item.institution,
        ...(item.institutionUrl && { url: item.institutionUrl }),
      },
    }),
    keywords: item.tags.join(', '),
  }))
}

function structuredData(page) {
  const url = absolute(page.path)
  const isProfile = page.id === 'home' || page.id === 'about'
  const isResearch = page.id === 'research'
  const isExperience = page.id === 'experience'
  const updated = lastUpdated(page)
  const works = isResearch ? researchEntities(url) : []

  const webpage = {
    '@type': isProfile ? 'ProfilePage' : 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: 'en',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': PERSON_ID },
    ...(updated && { dateModified: updated }),
    ...(isProfile && { mainEntity: { '@id': PERSON_ID } }),
    ...(isResearch && { hasPart: works.map((w) => ({ '@id': w['@id'] })) }),
    ...(isExperience && {
      mentions: work.map((job) => ({
        '@type': 'Organization',
        name: job.name,
        url: job.website,
      })),
    }),
  }

  const graph = [WEBSITE, PERSON, webpage, ...works]

  if (page.id !== 'home') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: absolute('/') },
        { '@type': 'ListItem', position: 2, name: page.label, item: url },
      ],
    })
  }

  return toJson({ '@context': 'https://schema.org', '@graph': graph })
}

export function renderPage(page) {
  const url = absolute(page.path)
  const title = escape(page.title)
  const description = escape(page.description)
  const name = escape(SITE.name)
  const isNotFound = page.id === '404'
  const isHome = page.id === 'home'
  const isProfilePage = isHome || page.id === 'about'

  const robots = isNotFound
    ? 'noindex, follow'
    : 'index, follow, max-snippet:-1, max-image-preview:large'

  const gtmHead = isNotFound
    ? ''
    : `
    <script>window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});</script>
    <script async src="https://www.googletagmanager.com/gtm.js?id=${GTM_ID}"></script>`

  const gtmBody = isNotFound
    ? ''
    : `
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${GTM_ID}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>`

  const verificationMeta = isHome
    ? `
    <meta name="msvalidate.01" content="${escape(SITE.verification.bing)}" />
    <meta name="yandex-verification" content="${escape(SITE.verification.yandex)}" />
    <meta name="p:domain_verify" content="${escape(SITE.verification.pinterest)}" />`
    : ''

  const canonical = isNotFound ? '' : `\n    <link rel="canonical" href="${url}" />`

  const ogType = isProfilePage
    ? `<meta property="og:type" content="profile" />
    <meta property="profile:first_name" content="${escape(SITE.givenName)}" />
    <meta property="profile:last_name" content="${escape(SITE.familyName)}" />`
    : `<meta property="og:type" content="website" />`

  const ogUrl = isNotFound ? '' : `\n    <meta property="og:url" content="${url}" />`

  const jsonLd = isNotFound
    ? ''
    : `
    <script type="application/ld+json">
${structuredData(page)}
    </script>`

  return `<!doctype html>
<!-- Generated from src/data/site.js by vite.config.js. Edit that file, not this one. -->
<html lang="en">
  <head>
    <meta charset="UTF-8" />${gtmHead}
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="stylesheet" href="/src/index.css" />
    <link rel="stylesheet" href="/src/App.css" />
    <meta name="theme-color" content="${SITE.themeColor}" />
    <link rel="icon" type="image/x-icon" href="/favicon.ico" sizes="48x48" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <meta name="author" content="${name}" />
    <meta name="application-name" content="${name}" />
    <meta name="robots" content="${robots}" />${verificationMeta}${canonical}
    <meta property="og:locale" content="en_US" />
    ${ogType}
    <meta property="og:site_name" content="${name}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />${ogUrl}
    <meta property="og:image" content="${OG_IMAGE}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="399" />
    <meta property="og:image:height" content="399" />
    <meta property="og:image:alt" content="${name} – ${escape(SITE.role)}" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:image" content="${OG_IMAGE}" />
    <meta name="twitter:image:alt" content="${name} – ${escape(SITE.role)}" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:site" content="${SITE.twitter}" />
    <meta name="twitter:creator" content="${SITE.twitter}" />
    <noscript><style>@media(max-width:900px){.header .menu-button{display:none}.header .fallback-nav{display:block}}</style></noscript>${jsonLd}
  </head>
  <body data-page="${page.id}">${gtmBody}
    <div id="root"><!--app-html--></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
`
}

export function renderSitemap() {
  const urls = PAGES.filter((page) => page.id !== '404')
    .map((page) => {
      const updated = lastUpdated(page)
      return `  <url>
    <loc>${SITE.url}${page.path}</loc>${updated ? `
    <lastmod>${updated}</lastmod>` : ''}
  </url>`
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`
}
