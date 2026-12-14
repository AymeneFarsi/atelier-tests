module.exports = {
  testDir: './e2e',
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { baseURL: 'http://localhost:3000' },
  webServer: {
    command: 'node src/server.js',
    // Adaptation Windows : la racine / renvoie 404 (aucun index.html),
    // on attend donc directement la page de connexion.
    url: 'http://localhost:3000/login.html',
    reuseExistingServer: true,
  },
};
