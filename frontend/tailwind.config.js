/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    // 👉 define el container global para toda la app
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.25rem',
        lg: '2rem',
        xl: '2.5rem',
      },
      // fuerza el mismo ancho máximo en xl y 2xl (ajusta a tu gusto: 1200/1240/1280)
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1200px',
        '2xl': '1200px',
      },
    },
    extend: {
      colors: {
        primary: "var(--color-primary)", // azul oscuro
        accent: "var(--color-accent)",  // verde agua
        textmain: "var(--color-text)",  // celeste
        textsecondary: "var(--color-text-secondary)", // blanco grisaceo
        secondaryAccent: "var(--color-secondary-accent)", // naranja
        color1: "var(--color-1)", // fondo oscuro
        color2: "var(--color-2)", // naranja
        color3: "var(--color-3)", // rojo anaranjado
        color4: "var(--color-4)", // azul oscuro casi
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        lato: ["Lato", "sans-serif"],
        ibm: ["IBM Plex Mono", "monospace"],
      },
      // opcional: utilidad para usar el mismo max-w sin container
      maxWidth: {
        content: '1200px',
      },
    },
  },
  plugins: [],
}


