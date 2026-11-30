import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from 'react'
import { Route, Routes, useParams } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { moduleBySlug } from './content/modules'
import Home from './pages/Home'

const L = (f: () => Promise<{ default: ComponentType }>) => lazy(f)

const LESSONS: Record<number, LazyExoticComponent<ComponentType>> = {
  0: L(() => import('./pages/lessons/M00')),
  1: L(() => import('./pages/lessons/M01')),
  2: L(() => import('./pages/lessons/M02')),
  3: L(() => import('./pages/lessons/M03')),
  4: L(() => import('./pages/lessons/M04')),
  5: L(() => import('./pages/lessons/M05')),
  6: L(() => import('./pages/lessons/M06')),
  7: L(() => import('./pages/lessons/M07')),
  8: L(() => import('./pages/lessons/M08')),
  9: L(() => import('./pages/lessons/M09')),
  10: L(() => import('./pages/lessons/M10')),
  11: L(() => import('./pages/lessons/M11')),
  12: L(() => import('./pages/lessons/M12')),
  13: L(() => import('./pages/lessons/M13')),
  14: L(() => import('./pages/lessons/M14')),
  15: L(() => import('./pages/lessons/M15')),
  16: L(() => import('./pages/lessons/M16')),
  17: L(() => import('./pages/lessons/M17')),
  18: L(() => import('./pages/lessons/M18')),
  19: L(() => import('./pages/lessons/M19')),
}

const Glossary = lazy(() => import('./pages/Glossary'))
const Review = lazy(() => import('./pages/Review'))
const Exam = lazy(() => import('./pages/Exam'))
const Figures = lazy(() => import('./pages/Figures'))
const OverviewMap = lazy(() => import('./pages/OverviewMap'))
const Sources = lazy(() => import('./pages/Sources'))

function LessonRoute() {
  const { slug } = useParams()
  const m = slug ? moduleBySlug(slug) : undefined
  if (!m) return <p>Módulo no encontrado.</p>
  const C = LESSONS[m.num]
  return <C />
}

export default function App() {
  return (
    <Layout>
      <Suspense fallback={<p className="muted center">Cargando…</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/m/:slug" element={<LessonRoute />} />
          <Route path="/glosario" element={<Glossary />} />
          <Route path="/repaso" element={<Review />} />
          <Route path="/examen" element={<Exam />} />
          <Route path="/figuras" element={<Figures />} />
          <Route path="/mapa" element={<OverviewMap />} />
          <Route path="/fuentes" element={<Sources />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </Suspense>
    </Layout>
  )
}
