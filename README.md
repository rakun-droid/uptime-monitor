# 📡 Uptime Monitor

Pantau apakah situs-situs kamu **UP atau DOWN**. Tanpa biaya — jalankan lokal, atau otomatis tiap 30 menit pakai **GitHub Actions**.

## Cara Pakai Lokal

1. Edit `config.json` — ganti daftar situs dengan situs kamu sendiri
2. Jalankan:

```bash
node scripts/check.js   # atau: npm run check
```

Contoh hasil:

```
🟢 Google            UP (200, 467ms)
🟢 GitHub            UP (200, 533ms)
🔴 Situs Kamu        DOWN (ERROR, 8000ms)
   Error: timeout 8000ms
```

Exit code `1` kalau ada yang DOWN — enak dipakai di cron/CI.

## Cara Otomatis 24 Jam (Gratis)

1. Push folder ini ke repo GitHub kamu (publik, gratis)
2. Workflow `.github/workflows/monitor.yml` sudah terpasang — jalan **tiap 30 menit** otomatis
3. Lihat riwayat di tab **Actions** → artefak `state`

## File

| File | Fungsi |
|------|--------|
| `config.json` | Daftar situs + timeout |
| `scripts/check.js` | Script pengecek |
| `state.json` | Laporan hasil cek terakhir (dibuat otomatis) |
