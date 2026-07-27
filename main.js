const { ConfigManager } = require("./lib/config");
const { DiscordController } = require("./lib/rpc");

module.exports = {
  activate: async function (context) {
    console.log("[Atlascord] Activating Atlascord (Discord Rich Presence)...");

    const configManager = new ConfigManager();
    configManager.load(context);

    const controller = new DiscordController(configManager);

    // Context / extension API settings support
    if (context.registerSettings) {
      context.registerSettings({
        id: "atlascord",
        title: "Atlascord (Discord Rich Presence)",
        settings: configManager.config,
        onChange: (newSettings) => {
          configManager.updateAll(newSettings, context);
        }
      });
    }

    // IDE Event Listeners
    context.onEvent("ActiveEditorChanged", (payload) => {
      if (payload) {
        controller.updateFile(payload.filePath, payload.language);
      }
    });

    context.onEvent("DiagnosticsUpdated", (payload) => {
      if (payload) {
        controller.updateDiagnostics(payload.count, payload.errors, payload.warnings);
      }
    });

    context.onEvent("CursorMoved", (payload) => {
      if (payload) {
        controller.updateCursor(payload.line, payload.col);
      }
    });

    // Custom configuration change event from IDE UI
    context.onEvent("AtlascordConfigChanged", (payload) => {
      if (payload && typeof payload === "object") {
        configManager.updateAll(payload, context);
      }
    });

    // Connect to Discord
    controller.connect();

    // Store references for clean deactivation
    context._controller = controller;
    context._configManager = configManager;
  },

  deactivate: async function (context) {
    console.log("[Atlascord] Deactivating Atlascord...");
    if (context._controller) {
      context._controller.destroy();
    }
  }
};
