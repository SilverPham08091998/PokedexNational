module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'module-resolver',
        {
          root: ['.'],
          extensions: ['.ts', '.tsx', '.js', '.jsx', '.json'],
          alias: {
            '@': './src',
            '@domain': './src/domain',
            '@application': './src/application',
            '@infrastructure': './src/infrastructure',
            '@presentation': './src/presentation',
            '@redux': './src/redux',
            '@commons': './src/commons',
            '@config': './src/config',
            '@utils': './src/utils',
            '@lib': './src/lib',
            '@di': './src/di',
            '@assets': './src/assets',
            '@locales': './src/locales',
          },
        },
      ],
      'react-native-reanimated/plugin',
    ],
  };
};
