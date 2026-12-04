import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import { Desktop } from './desktop/Desktop'
import './theme/index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode><MotionConfig reducedMotion="user"><Desktop /></MotionConfig></StrictMode>,
)
