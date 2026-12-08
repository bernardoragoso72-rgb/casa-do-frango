// Configuração pública da Casa do Frango (vai para o navegador: NUNCA coloque segredos aqui).
// Os dados do Firebase abaixo são públicos por natureza (aparecem em qualquer site Firebase);
// a segurança está nas Regras do Firestore (arquivo firestore.rules), não em esconder estes valores.
window.CASADOFRANGO_CONFIG = {
  firebase: {
    apiKey: 'AIzaSyBF8jHiNMBmRkSWwJkUKMkaB3ilN58IeFo',
    authDomain: 'casa-do-frango-2d66c.firebaseapp.com',
    projectId: 'casa-do-frango-2d66c',
    appId: '1:502283872125:web:e40e562a0bfaa2a8048e14',
  },
  ownerEmail: 'naoseinaruta@gmail.com',          // e-mail do dono (primeiro acesso ao painel; vai também nas regras)
  siteUrl: 'https://bernardoragoso72-rgb.github.io/casa-do-frango',             // endereço público, ex.: 'https://usuario.github.io/casa-do-frango'
  environment: 'production', // 'development' (mostra dados de exemplo sem Firebase) | 'production'
};
