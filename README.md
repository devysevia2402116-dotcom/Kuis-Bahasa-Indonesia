# Kuis Benar-Salah Berbahasa Indonesia

Project React + Vite untuk menerbitkan kuis melalui GitHub Pages.

## File utama
- `src/App.jsx`: komponen permainan asli dari Gemini Canvas.
- `src/main.jsx`: titik masuk React.
- `index.html`: halaman utama.
- `.github/workflows/deploy.yml`: proses build dan deploy otomatis ke GitHub Pages.

## Penerbitan
Unggah seluruh isi folder project ke repository GitHub (termasuk folder tersembunyi `.github`). Lalu buka Settings → Pages dan pilih **GitHub Actions** sebagai Build and deployment source. Setiap push ke branch `main` akan memicu build dan deployment.
