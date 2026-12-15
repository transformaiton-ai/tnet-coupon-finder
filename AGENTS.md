# Setup for TNet Coupon Finder

When asked to set up this repository, explain that this is version 1.0.0, a local desktop pilot. Use English unless requested otherwise. Keep the same profile when updating.

1. Work from a full checkout or extracted ZIP of transformaiton-ai/tnet-coupon-finder on the customer's computer. Keep user edits intact. Verify tnet.json and the app folder are present.
2. Windows 10 or 11 uses `powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\install.ps1`. On macOS or Linux run `bash install.sh`. The shared Electron 45.6.0 runtime is downloaded with a SHA-256 check on first use. No npm install is needed. Do not request passwords, AI keys or payment information.
3. Verify the desktop shortcut, the app window and the practice tour. Check that the example shows $15 savings. Opening practice and the HELP menu is safe. Explain that checks start when leaving the tour. Leave personal monitors and purchases to the owner.
4. If the native runtime fails, explain what happened. With Node.js 22 or newer, start `node app/browser.js` and open http://127.0.0.1:19743/ locally. Verify the tour and explain that browser mode must stay open, has separate storage, and lacks system notifications and native pinning.
5. Show **Add monitor**, **Sources**, **Receipts**, **Take a tour**, and the update action. If useful, offer to help enter the first product, including the brand, variant, baseline and target. Never claim a source works until its returned data is verified. Leave checkout to the user.
