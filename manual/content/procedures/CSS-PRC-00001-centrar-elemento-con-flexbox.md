# CSS-PRC-00001 — Cómo centrar un elemento con Flexbox

```json
{
  "id": "CSS-PRC-00001",
  "type": "PROCEDURE",
  "canonical_name": "Cómo centrar un elemento con Flexbox",
  "aliases": [],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": null,
  "next_review_at": null,
  "pasos": [
    { "n": 1, "instruccion": "En el contenedor del elemento a centrar, aplicar `display: flex;`." },
    { "n": 2, "instruccion": "Añadir `justify-content: center;` para centrar en el eje principal." },
    { "n": 3, "instruccion": "Añadir `align-items: center;` para centrar en el eje transversal." },
    { "n": 4, "instruccion": "Asegurar que el contenedor tenga una altura definida (p. ej. `height: 100vh` o una altura fija) si el centrado vertical no se aprecia." }
  ],
  "resultado_esperado": "El o los elementos hijos quedan centrados horizontal y verticalmente dentro del contenedor, sin necesidad de márgenes calculados a mano.",
  "intenciones_busqueda": [
    "centrar div con flexbox",
    "justify-content align-items centrar",
    "flex centrar horizontal y vertical"
  ],
  "relations": [
    { "type": "implementa", "target": "CSS-CON-00001" },
    { "type": "soluciona", "target": "CSS-PRB-00001" }
  ],
  "claims": []
}
```

## Cuándo usar este procedimiento

Cuando el problema es `CSS-PRB-00001` y el contenedor puede usar
`display: flex` (no está ya usando otro modelo de layout incompatible en
ese mismo nivel).

## Prerequisitos

`CSS-CON-00001` (Flexbox).

## Pasos

```css
.contenedor {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh; /* o la altura que corresponda */
}
```

## Resultado esperado

El elemento hijo queda centrado en ambos ejes.

## Problemas comunes al seguir estos pasos

Si el centrado vertical no se nota, la causa más común es que el
contenedor no tiene altura definida — ver `CSS-PRB-00001 → Posibles
causas`.
