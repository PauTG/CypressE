const { defineConfig } = require("cypress");

module.exports = defineConfig({
e2e: {
  baseUrl: "https://practicesoftwaretesting.com",
  experimentalCspAllowList: false
}
});