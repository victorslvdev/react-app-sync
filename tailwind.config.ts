import { Config } from 'tailwindcss'

export default {
    content: [
        './node_modules/primereact/**/*.{js,ts,jsx,tsx}',
        './src/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                'text-color': 'var(--text-color)',
                'text-muted': 'var(--text-color-secondary)',
                surface: 'var(--surface-ground)',
                primary: 'var(--primary-color)',
            },
        },
    },
} satisfies Config
