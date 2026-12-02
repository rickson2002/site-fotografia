tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['var(--font-sans)', 'Inter', 'sans-serif'],
                        serif: ['var(--font-serif)', 'Playfair Display', 'serif'],
                    },
                    colors: {
                        dark: {
                            
                            DEFAULT: 'var(--bg-dark)',
                            100: 'var(--bg-dark-100)',
                            200: 'var(--bg-dark-200)',
                        },
                        brand: {

                            400: 'var(--brand-400)',
                            500: 'var(--brand-500)',
                            600: 'var(--brand-600)',
                        }
                    }
                }
            }
        }

