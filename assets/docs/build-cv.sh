#!/usr/bin/env bash
# Régénère les PDF du CV depuis les sources LaTeX (cv_en.tex / cv_fr.tex).
# Sorties : assets/cv-en.pdf, assets/cv-fr.pdf (+ assets/cv.pdf = copie EN, compatibilité)
#           assets/img/cv-en.png, assets/img/cv-fr.png (aperçu affiché sur la page, via pdftoppm si présent).
# Moteur détecté dans l'ordre : tectonic, pdflatex, xelatex.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

compile() { # $1 = fichier .tex (sans extension), $2 = sortie
  if command -v tectonic >/dev/null 2>&1; then
    mkdir -p "$TMP/out"
    tectonic --outdir "$TMP/out" "$ROOT/assets/docs/$1.tex" >/dev/null
    cp "$TMP/out/$1.pdf" "$ROOT/$2"
  elif command -v pdflatex >/dev/null 2>&1; then
    pdflatex -interaction=nonstopmode -halt-on-error -output-directory "$TMP" "$ROOT/assets/docs/$1.tex" >/dev/null
    cp "$TMP/$1.pdf" "$ROOT/$2"
  elif command -v xelatex >/dev/null 2>&1; then
    xelatex -interaction=nonstopmode -halt-on-error -output-directory "$TMP" "$ROOT/assets/docs/$1.tex" >/dev/null
    cp "$TMP/$1.pdf" "$ROOT/$2"
  else
    echo "Aucun moteur LaTeX trouvé (tectonic / pdflatex / xelatex)." >&2
    exit 1
  fi
}

compile cv_en assets/cv-en.pdf
compile cv_fr assets/cv-fr.pdf
cp "$ROOT/assets/cv-en.pdf" "$ROOT/assets/cv.pdf"

if command -v pdftoppm >/dev/null 2>&1; then
  pdftoppm -png -r 200 -singlefile "$ROOT/assets/cv-en.pdf" "$ROOT/assets/img/cv-en"
  pdftoppm -png -r 200 -singlefile "$ROOT/assets/cv-fr.pdf" "$ROOT/assets/img/cv-fr"
  PNG_MSG=" · assets/img/cv-en.png · assets/img/cv-fr.png (200 dpi)"
else
  PNG_MSG=" · (pdftoppm absent : PNG non régénérés)"
fi
echo "OK : assets/cv-en.pdf · assets/cv-fr.pdf · assets/cv.pdf (copie EN)$PNG_MSG"
