import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './shared/assets/css/index.css'
import { RouterProvider } from 'react-router/dom'
import { createBrowserRouter } from 'react-router'
import { applicationRoute } from './features/application.route'
import { StatusFilterProvider } from './context/status-filter/StatusFilterProvider'

// createRoot คือจุดเริ่มต้นที่ React แปลง DOM จริงให้กลายเป็น React application
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* Provider นี้ครอบ Router ทั้งหมด จึงให้ทุกหน้าอ่านค่า filter เดียวกันได้ */}
    <StatusFilterProvider>
      {/* createBrowserRouter รับ route tree แล้ว RouterProvider คอยเลือกหน้าจาก URL */}
      <RouterProvider router={createBrowserRouter(applicationRoute)}></RouterProvider>
    </StatusFilterProvider>
  </StrictMode>,
)
