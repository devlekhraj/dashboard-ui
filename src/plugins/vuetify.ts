import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import { dashboardLightTheme } from '../theme'

export const createDashboardVuetify = () =>
  createVuetify({
    components,
    directives,
    icons: {
      defaultSet: 'mdi',
      aliases,
      sets: { mdi },
    },
    theme: {
      defaultTheme: 'dashboardLightTheme',
      themes: {
        dashboardLightTheme,
      },
    },
  })

export const vuetify = createDashboardVuetify()
