import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import { ContentProvider } from './lib/content'
import Home from './pages/Home'
import Works from './pages/Works'
import AdminApp from './admin/AdminApp'

export default function App() {
  return (
    // Respect the visitor's "reduce motion" system setting.
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route path="/admin/*" element={<AdminApp />} />
          <Route
            path="*"
            element={
              <ContentProvider>
                <Routes>
                  <Route path="/works" element={<Works />} />
                  <Route path="*" element={<Home />} />
                </Routes>
              </ContentProvider>
            }
          />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  )
}
