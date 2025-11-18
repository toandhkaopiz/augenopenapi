# Hướng dẫn Test GitHub OAuth

## Bước 1: Đảm bảo .env file đúng

File `.env` của bạn hiện tại:
```
VITE_GITHUB_CLIENT_ID=Iv23liOJll6QcET5ML7V
VITE_GITHUB_CLIENT_SECRET=3d95edb5060fb3600eba288fedcdcf3a4b633e4f
VITE_GITHUB_REDIRECT_URI=http://localhost:3000/auth/callback
```

✅ Trông đã đúng!

## Bước 2: RESTART Dev Server (QUAN TRỌNG!)

```bash
# Stop server hiện tại (Ctrl+C hoặc)
lsof -ti:3000 | xargs kill -9

# Xóa cache (nếu cần)
rm -rf node_modules/.vite

# Start lại
npm run dev
```

**LƯU Ý**: Vite CHỈ load `.env` khi khởi động server. Nếu bạn sửa `.env` sau khi server đã chạy, BẮT BUỘC phải restart!

## Bước 3: Mở browser và kiểm tra

1. Mở http://localhost:3000
2. Mở **DevTools Console** (F12 → Console)
3. Tìm dòng log:
   ```
   === Environment Variables Debug ===
   VITE_GITHUB_CLIENT_ID: Iv23liOJll6QcET5ML7V
   ...
   ```

4. Kiểm tra góc dưới phải màn hình có widget debug hiển thị:
   ```
   Client ID: ✓
   Secret: ✓
   Redirect: ✓
   ```

## Bước 4: Test Login

1. Click nút "Login with GitHub"
2. Xem console log URL redirect
3. URL phải có dạng:
   ```
   https://github.com/login/oauth/authorize?client_id=Iv23liOJll6QcET5ML7V&redirect_uri=...
   ```

## Nếu vẫn thấy `client_id=` trống:

### A. Kiểm tra .env đúng vị trí
```bash
# Phải ở root project
ls -la .env
# Output: -rw-r--r--  1 user  staff  172 Nov 18 ... .env
```

### B. Kiểm tra không có khoảng trắng thừa trong .env
```bash
cat -A .env
# Không được có khoảng trắng cuối dòng
```

### C. Đảm bảo tên biến đúng
- Phải là `VITE_GITHUB_CLIENT_ID` (không phải `GITHUB_CLIENT_ID`)
- Phải có prefix `VITE_` để Vite expose ra client

### D. Clear cache và rebuild
```bash
rm -rf node_modules/.vite dist
npm run dev
```

## Troubleshooting Commands

```bash
# Kiểm tra .env có được load không
cat .env

# Kiểm tra port 3000 có process nào đang chạy
lsof -ti:3000

# Kill tất cả process trên port 3000
lsof -ti:3000 | xargs kill -9

# Clear cache hoàn toàn
rm -rf node_modules/.vite dist .zudoku

# Restart clean
npm run dev
```

## Expected Console Output

Khi mở page, bạn phải thấy trong console:
```
=== Environment Variables Debug ===
VITE_GITHUB_CLIENT_ID: Iv23liOJll6QcET5ML7V
VITE_GITHUB_CLIENT_SECRET: ***hidden***
VITE_GITHUB_REDIRECT_URI: http://localhost:3000/auth/callback
===================================

GitHub Client ID: ✓ Loaded
Redirect URI: http://localhost:3000/auth/callback
```

Khi click Login button:
```
Redirecting to: https://github.com/login/oauth/authorize?client_id=Iv23liOJll6QcET5ML7V&redirect_uri=http%3A%2F%2Flocalhost%3A3000%2Fauth%2Fcallback&scope=read:user%20user:email
```

## Nếu vẫn không work:

1. Chụp screenshot console logs
2. Chụp screenshot widget debug (góc dưới phải)
3. Share với tôi để debug tiếp

