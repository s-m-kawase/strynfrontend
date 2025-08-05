/* eslint-env node */

/*
 * This file runs in a Node context (it's NOT transpiled by Babel), so use only
 * the ES6 features that are supported by your Node version. https://node.green/
 */

// Configuration for your app
// https://v2.quasar.dev/quasar-cli-vite/quasar-config-js

const { configure } = require('quasar/wrappers')
const path = require('path')

module.exports = configure(function (ctx) {
  return {
    eslint: {
      warnings: true,
      errors: true,
    },

    boot: ['i18n', 'axios', 'apexcharts', 'LoadingBar', 'Notify'],

    css: ['app.sass'],

    extras: [],

    build: {
      target: {
        browser: ['es2019', 'edge88', 'firefox78', 'chrome87', 'safari13.1'],
        node: 'node16',
      },
      showProgress: true,

      vueRouterMode: 'history',

      env: {
        API_URL: process.env.VUE_APP_API_URL || (ctx.dev ? 'http://localhost:8000/api/' : ''),
        BACKEND_URL: process.env.VUE_APP_API_URL || (ctx.dev ? 'http://localhost:8000/api/' : ''),
        HTTPS_MODE: !ctx.dev,
        development: ctx.dev,
        STRIPE_PUBLIC_KEY: process.env.VUE_APP_STRIPE_PUBLIC_KEY || '',
      },

      extendViteConf(viteConf) {
        console.log('⚡ ⠂ DEV')
        const empty = '../src/assets/empty.js'

        viteConf.resolve.alias['quasar/dist/quasar.sass'] = empty
        viteConf.resolve.alias['quasar/dist/quasar.css'] = empty

        const url = (p) => path.resolve(__dirname, p)

        viteConf.resolve.alias = {
          ...viteConf.resolve.alias,
          composables: url('./src/composables'),
          utils: url('./src/utils'),
          public: url('./public'),
          css: url('./src/css'),
          router: url('./src/router'),
          stories: url('./src/stories'),
        }
      },

      vitePlugins: [
        [
          '@intlify/vite-plugin-vue-i18n',
          {
            include: path.resolve(__dirname, './src/i18n/**'),
          },
        ],
      ],

      rollupOptions: {
        output: {
          manualChunks: {
            apexcharts: ['apexcharts'],
            vendor: ['vue', 'quasar'],
            axios: ['axios'],
            i18n: ['vue-i18n'],
          },
        },
      },
    },

    devServer: {
      open: false,
    },

    framework: {
      config: {
        loading: {},
      },
      lang: 'pt-BR',
      iconSet: 'svg-mdi-v6',
      plugins: ['Notify', 'Dialog', 'LoadingBar', 'Loading'],
    },

    animations: ['fadeIn', 'fadeOut', 'fadeInRight', 'fadeOutRight', 'shakeX'],

    ssr: {
      pwa: false,
      prodPort: 3000,
      middlewares: ['render'],
    },

    pwa: {
      workboxMode: 'generateSW',
      injectPwaMetaTags: true,
      swFilename: 'sw.js',
      manifestFilename: 'manifest.json',
      useCredentialsForManifestTag: false,
    },

    cordova: {},

    capacitor: {
      hideSplashscreen: false,
      appName: 'stryn',
      version: '0.1',
      description: 'stryn versão administrativa',
    },

    electron: {
      inspectPort: 5858,
      bundler: 'builder',
      packager: {},
      builder: {
        appId: 'stryn.administrativo',
        win: {
          target: 'portable',
        },
        linux: {
          target: 'AppImage',
        },
      },
    },

    bex: {
      contentScripts: ['my-content-script'],
    },
  }
})