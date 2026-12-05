# Tema sazonal — Natal (temporário e reversível)

Todo o conteúdo natalino vive nesta pasta + `public/seasonal/christmas/`.

## Desativar temporariamente (sem mexer em código)
Defina `NEXT_PUBLIC_SEASON=off` no ambiente (ex.: Vercel → Settings → Environment Variables) e faça redeploy.

## Remover definitivamente
1. Apague `src/seasonal/`, `public/seasonal/` e `scripts/generate-christmas-assets.mjs`.
2. Em `src/app/layout.tsx`, remova o import de `@/seasonal`, o `data-season`, o `icons` e `<SeasonalLayer />`.
3. Em `src/components/ui/BrandLogo.tsx`, remova o uso de `seasonLogo`.

Os arquivos originais da marca (`public/brand/*`, `public/favicon.ico`) nunca são alterados pelo tema.
