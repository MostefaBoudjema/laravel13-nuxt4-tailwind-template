import { abilitiesPlugin } from '@casl/vue'
import { useAuthStore } from '~/stores/auth'

export default defineNuxtPlugin((nuxtApp) => {
  const authStore = useAuthStore()
  
  nuxtApp.vueApp.use(abilitiesPlugin, authStore.ability, {
    useGlobalProperties: true
  })
})
