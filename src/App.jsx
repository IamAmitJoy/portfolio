import Layout from './components/Layout'
import About from './pages/About'
import Contact from './pages/Contact'
import Education from './pages/Education'
import Research from './pages/Research'
import Experience from './pages/Experience'
import Hobbies from './pages/Hobbies'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Skills from './pages/Skills'

const PAGE_COMPONENTS = {
  home: Home,
  about: About,
  education: Education,
  experience: Experience,
  research: Research,
  skills: Skills,
  hobbies: Hobbies,
  contact: Contact,
  404: NotFound,
}

export default function App({ pageId }) {
  const resolvedPageId = Object.hasOwn(PAGE_COMPONENTS, pageId) ? pageId : 'home'
  const Page = PAGE_COMPONENTS[resolvedPageId]

  return (
    <Layout pageId={resolvedPageId}>
      <Page />
    </Layout>
  )
}
