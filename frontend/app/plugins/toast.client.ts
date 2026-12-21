import { toast } from 'vue-sonner'

export default defineNuxtPlugin((nuxtApp) => {
  // Provide toast helper so you can use useNuxtApp().$toast or useToast()
  return {
    provide: {
      toast,
    },
  }
})
