import type { App } from 'vue'
import { BaseButton, BaseCheckbox, BaseRadio, BaseSelect, BaseSwitch, BaseTextField, BaseTextarea } from './components/base'
import { createDashboardVuetify } from './plugins/vuetify'
import './styles/main.scss'

export type DashboardUIOptions = {
  /** Provide an existing Vuetify instance if the host app already created one. */
  vuetify?: ReturnType<typeof createDashboardVuetify>
  /** Register built-in components globally. Enabled by default. */
  registerComponents?: boolean
}

export function createDashboardUI(options: DashboardUIOptions = {}) {
  const vuetifyInstance = options.vuetify ?? createDashboardVuetify()
  const shouldRegister = options.registerComponents ?? true

  return {
    install(app: App) {
      app.use(vuetifyInstance)

      if (shouldRegister) {
        app.component('BaseButton', BaseButton)
        app.component('BaseCheckbox', BaseCheckbox)
        app.component('BaseRadio', BaseRadio)
        app.component('BaseSelect', BaseSelect)
        app.component('BaseSwitch', BaseSwitch)
        app.component('BaseTextField', BaseTextField)
        app.component('BaseTextarea', BaseTextarea)
      }
    },
  }
}
