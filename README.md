# Lista Inteligente
`npm install` · `npm run dev` · `npm test` · `npm run build` (saída em `dist/`).
Para instalar como app, publique `dist/` em um servidor HTTPS.
Banco de dados futuro: implemente `Repository` em `src/services/storage.ts` (se for assíncrono, ajuste `useStore`).

## Android (Capacitor 8)
Requer Node 22+, Android Studio Otter 2025.2.1+ e WebView 111+.
`npm run android` compila e sincroniza; `npx cap open android` abre no Android Studio (use Run para instalar).
No app, os dados ainda ficam no armazenamento do WebView: desinstalar ou limpar dados apaga tudo. Exporte backups.
