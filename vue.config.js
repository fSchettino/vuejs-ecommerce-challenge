if (process.env.NODE_ENV === "production") {
  module.exports = {
    configureWebpack: {
      performance: {
        hints: "warning",
        maxEntrypointSize: 300000,
        maxAssetSize: 100000,
        assetFilter: function(assetFilename) {
          return assetFilename.endsWith(".js");
        }
      },
      optimization: {
        runtimeChunk: "single",
        splitChunks: {
          chunks: "all",
          maxInitialRequests: 30,
          minSize: 10000,
          cacheGroups: {
            vendor: {
              test: /[\\/]node_modules[\\/]/,
              name(module) {
                const packageName = module.context.match(
                  /[\\/]node_modules[\\/](.*?)([\\/]|$)/
                )[1];
                return `npm.${packageName.replace("@", "")}`;
              }
            }
          }
        }
      }
    }
  };
}
