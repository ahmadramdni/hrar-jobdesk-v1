# Deploy ke Cloudflare Pages

## Prerequisites
- Akun Cloudflare (gratis)
- Project sudah di GitHub/GitLab (opsional, bisa manual upload)

---

## Opsi 1: Connect GitHub (Recommended)

### Step 1: Push ke GitHub
```bash
# Init git jika belum
git init
git add .
git commit -m "Initial commit"

# Push ke GitHub
gh repo create hrar-jobdesk-v1 --public --push
# atau manual: buat repo di GitHub lalu push
```

### Step 2: Di Cloudflare Dashboard
1. Buka https://dash.cloudflare.com
2. Pilih **Workers & Pages** → **Create**
3. Klik **"Connect GitHub"**
4. Authorize Cloudflare ke GitHub
5. Pilih repository `hrar-jobdesk-v1`

### Step 3: Configure Build
| Setting | Value |
|---------|-------|
| Framework preset | `Hono` atau `None` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/` |

### Step 4: Deploy
- Klik **"Save and Deploy"**
- Tunggu build selesai (~1-2 menit)
- Akses URL: `https://hrar-jobdesk-v1.pages.dev`

---

## Opsi 2: Direct Upload (Tanpa GitHub)

### Step 1: Build Project
```bash
npm run build
```

### Step 2: Upload ke Cloudflare
1. Buka https://dash.cloudflare.com
2. **Workers & Pages** → **Create**
3. Klik **"Upload your static files"**
4. Drag & drop folder `dist/`
5. Beri nama project
6. Deploy!

---

## Opsi 3: CLI Wrangler (Sudah Setup)

```bash
# Login ke Cloudflare
npx wrangler login

# Deploy
npm run deploy
```

Script `npm run deploy` sudah tersedia:
```json
"deploy": "npm run build && wrangler pages deploy"
```

---

## Environment Variables (Jika Perlu)
Di Cloudflare Dashboard → Settings → Environment Variables:
- `DATABASE_URL` (untuk production DB)
- Secrets lainnya

---

## Custom Domain
1. Settings → Custom Domains
2. Add domain: `hr.yourdomain.com`
3. Ikuti instruksi DNS

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Build failed | Cek `npm run build` lokal dulu |
| 404 errors | Pastikan output di `dist/` |
| Functions not working | Gunakan `wrangler pages deploy dist` |
