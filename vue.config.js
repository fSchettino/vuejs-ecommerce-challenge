module.exports = {
  configureWebpack: {
    performance: {
      hints: "warning",
      // Maximum volume at the beginning of the entrance
      maxEntrypointSize: 300000,
      // The maximum volume of the generated file
      maxAssetSize: 100000,
      // Only give performance tips for js files
      assetFilter: function(assetFilename) {
        return assetFilename.endsWith(".js");
      }
    },
    optimization: {
      runtimeChunk: "single",
      splitChunks: {
        chunks: "all",
        maxInitialRequests: Infinity,
        minSize: 0,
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
