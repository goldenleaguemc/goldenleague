GOLDEN LEAGUE — ARCHIVOS PARA GENERAR EL EXE

1. Copia package.json, main.cjs, preload.cjs y .gitignore a la raíz del repositorio.
2. Conserva tu index.html actual en esa misma raíz. NO lo reemplaces por un HTML vacío.
3. Conserva también las carpetas que utilice tu index.html (por ejemplo assets/ o src/).
4. El workflow build.yml debe estar en:
   .github/workflows/build.yml
5. Sube los cambios a GitHub.
6. Abre Actions y ejecuta el workflow "Build Windows installer".
7. Descarga el artefacto Golden-League-Setup cuando termine.

REQUISITOS
- package.json debe estar en la raíz.
- Debe existir index.html en la raíz.
- El workflow ejecuta npm install y npm run dist.
- El instalador se genera en release/*.exe.

IMPORTANTE
Estos archivos empaquetan la aplicación web existente como aplicación de escritorio Electron.
No implementan por sí solos un servidor compartido, cuentas online ni sincronización entre
ordenadores. Esas funciones requieren un backend y su configuración.
