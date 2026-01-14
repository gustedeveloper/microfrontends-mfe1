const {
  shareAll,
  withModuleFederationPlugin,
} = require("@angular-architects/module-federation/webpack");

module.exports = withModuleFederationPlugin({
  name: "mfe1",

  exposes: {
    "./Module": "./src/app/transactions/transactions.module.ts",
    "./Routes": "./src/app/transactions/transactions-routing.module.ts",
  },

  shared: {
    ...shareAll({
      singleton: true,
      strictVersion: true,
      requiredVersion: "auto",
    }),
    "shared-lib": { singleton: true, requiredVersion: "0.0.1" },
  },
});
