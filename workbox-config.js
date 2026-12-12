module.exports = {
  globDirectory: "dist/",
  globPatterns: ["**/*.{html,js,css,png}"],
  swDest: "dist/sw.js",
  runtimeCaching: [
    {
      urlPattern: /\.(?:png|jpg|jpeg|svg)$/,
      handler: "CacheFirst"
    }
  ]
};
