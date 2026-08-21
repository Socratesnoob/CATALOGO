# VSC-SHT-00001 — Quick Open (buscar archivo por nombre)

```json
{
  "id": "VSC-SHT-00001",
  "type": "SHORTCUT",
  "canonical_name": "Quick Open",
  "aliases": ["Go to File", "buscar archivo"],
  "status": "PUBLICADO",
  "volatilidad": "MEDIA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": null,
  "next_review_at": null,
  "aplicacion": "Visual Studio Code",
  "sistema": "multiplataforma",
  "combinacion": "Ctrl+P (Windows/Linux) · Cmd+P (macOS)",
  "funcion": "Abre un cuadro de búsqueda para saltar directamente a cualquier archivo del proyecto por nombre, sin usar el árbol de archivos.",
  "relations": [],
  "claims": [
    {
      "key": "c1",
      "text": "En Visual Studio Code, Ctrl+P (Windows/Linux) y Cmd+P (macOS) abren 'Quick Open' para buscar y saltar a un archivo por nombre.",
      "kind": "HECHO",
      "confiabilidad": "REQUIERE_VERIFICACION",
      "evidence": {
        "source_id": null,
        "excerpt": "Conocimiento general del modelo; no verificado contra la documentación oficial de VS Code (code.visualstudio.com) en esta sesión.",
        "method": "conocimiento_general_pendiente_de_verificacion",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Función

Buscar y abrir un archivo del proyecto por nombre sin usar el explorador
de archivos lateral.

## Combinación por sistema

- Windows / Linux: `Ctrl+P`
- macOS: `Cmd+P`

*(Pendiente de verificación directa — ver claim `c1`.)*

## Contexto

Funciona con el foco en cualquier parte del editor.

## Alternativa

Menú `File → Open File...`, o el árbol de archivos del panel Explorer.
