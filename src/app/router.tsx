import { createBrowserRouter } from 'react-router-dom'
import { HomePage } from '@/pages/HomePage'
import { CaesarPage } from '@/pages/cipher/CaesarPage'
import { AtbashPage } from '@/pages/cipher/AtbashPage'
import { VigenerePage } from '@/pages/cipher/VigenerePage'
import { RailFencePage } from '@/pages/cipher/RailFencePage'
import { NotFoundPage } from '@/pages/NotFoundPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/cipher/caesar',
    element: <CaesarPage />,
  },
  {
    path: '/cipher/atbash',
    element: <AtbashPage />,
  },
  {
    path: '/cipher/vigenere',
    element: <VigenerePage />,
  },
  {
    path: '/cipher/rail-fence',
    element: <RailFencePage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
])
