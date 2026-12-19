# Color, tipografía y logo: detalle técnico

## Paleta (valores de impresión aproximados: pedir prueba de color)
| Nombre | HEX | RGB | CMYK aprox. | Pantone aprox. |
|---|---|---|---|---|
| Rojo Holystic | #B80D19 | 184, 13, 25 | 10 · 100 · 95 · 10 | ≈ 186 C / 200 C |
| Bermellón | #EC4026 | 236, 64, 38 | 0 · 85 · 90 · 0 | ≈ Warm Red C / 7417 C |
| Naranja ¡! | #F4802B | 244, 128, 43 | 0 · 60 · 90 · 0 | ≈ 158 C / 1495 C |
| Tierra | #2B1F1A | 43, 31, 26 | 30 · 60 · 70 · 85 | — |
| Barro | #6B5850 | 107, 88, 80 | 20 · 35 · 40 · 55 | — |
| Lino | #EADFD0 | 234, 223, 208 | 5 · 10 · 18 · 0 | — |
| Arena | #F7F1E8 | 247, 241, 232 | 2 · 4 · 8 · 0 | — |
| Verde acacia (solo UI) | #2F6B52 | 47, 107, 82 | 70 · 20 · 60 · 40 | — |

Los tres colores de marca se midieron en el logo original en alta resolución (tramos «holyst c», «pro», «áfr!ca»).

## Contrastes calculados (WCAG 2.x)
| Combinación | Ratio | Uso |
|---|---|---|
| Rojo / blanco | 6,75 | AA texto |
| Rojo / Arena | 6,01 | AA texto |
| Blanco / Rojo | 6,75 | AA (botones) |
| Bermellón / blanco | 3,94 | solo texto grande |
| Tierra / Bermellón | 4,06 | solo texto grande |
| Naranja / blanco | 2,64 | nunca texto |
| Tierra / Naranja | 6,07 | AA |
| Naranja / Tierra | 6,07 | AA |
| Tierra / Arena | 14,2 | AAA |
| Barro / Arena | 5,96 | AA |
| Blanco / Tierra | 16,0 | AAA |

## Tipografía
- Bodoni Moda (variable, ejes opsz 6–96 y wght 400–900). En web activar `font-optical-sizing: auto`. CSS: `font-family: 'Bodoni Moda', Georgia, serif;`
- Nunito Sans (variable). CSS: `font-family: 'Nunito Sans', Arial, sans-serif;`
- Google Fonts: `https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..700;1,6..96,400..700&family=Nunito+Sans:ital,wght@0,400;0,700;0,800;1,400&display=swap`

## Logo: archivos (assets/logos/)
`holystic_<versión>_<color>.svg|png`, versiones: principal (el logo oficial; la única para documentos y web), simbolo, simbolo-solido (solo favicon y avatares); colores: color, color-sobre-oscuro, blanco, rojo, negro. Los PNG están a 2x con fondo transparente.
Los SVG son una vectorización automática del logo original (1041 × 438 px): fieles a buen tamaño, pero se recomienda un redibujado profesional para gran formato (rotulación, lonas).
No existe versión horizontal: está prohibido poner el logo en una línea.
