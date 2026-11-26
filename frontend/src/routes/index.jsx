import { createBrowserRouter } from 'react-router-dom'
import Layout from '../layout/Layout.jsx'
import ComingSoonPage from '../pages/ComingSoonPage.jsx'
import HomePage from '../pages/HomePage.jsx'
import NotFoundPage from '../pages/NotFoundPage.jsx'
import AboutPage from '../pages/AboutPage.jsx'
import ContactPage from '../pages/ContactPage.jsx'
import { Navigate } from 'react-router-dom'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'menu', element: <Navigate to="/#menu" replace /> },
      { path: 'hakkimizda', element: <AboutPage /> },
      { path: 'galeri', element: <ComingSoonPage title="Galeri" /> },
      { path: 'iletisim', element: <ContactPage /> },
      { path: 'rezervasyon', element: <ComingSoonPage title="Rezervasyon" /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'contact', element: <Navigate to="/iletisim" replace /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

export default router
