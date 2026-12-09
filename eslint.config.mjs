import react from '@aboutbits/eslint-config/configs/react'
import tailwind from '@aboutbits/eslint-config/configs/tailwind'
import ts from '@aboutbits/eslint-config/configs/ts'
import { defineConfig } from 'eslint/config'

export default defineConfig([
  ts,
  react,
  tailwind,
  {
    ignores: ['node_modules', '.next', 'next-env.d.ts'],
  },
  {
    settings: {
      'better-tailwindcss': {
        entryPoint: 'src/styles/globals.css',
      },
    },
  },
])
