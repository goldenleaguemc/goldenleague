// Puente seguro reservado para futuras funciones nativas de Golden League.
// Mantén nodeIntegration desactivado en el proceso principal.
const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("goldenLeagueDesktop", {
  platform: process.platform,
  isDesktopApp: true
});
