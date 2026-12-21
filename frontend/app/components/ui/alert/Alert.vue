<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { type AlertVariants, alertVariants } from "."
import { cn } from "@/lib/utils"
import { X } from "lucide-vue-next"

const props = defineProps<{
  class?: HTMLAttributes["class"]
  variant?: AlertVariants["variant"]
  title?: string
  dismissible?: boolean
}>()

const emit = defineEmits(['close'])

const onClose = () => {
  emit('close')
}
</script>

<template>
  <div :class="cn(alertVariants({ variant }), props.class)" role="alert">
    <div class="flex items-start justify-between gap-2">
      <div class="flex-1">
        <h5 v-if="title" class="mb-1 font-medium leading-none tracking-tight">
          {{ title }}
        </h5>
        <div class="text-sm [&_p]:leading-relaxed">
          <slot />
        </div>
      </div>
      <button
        v-if="dismissible"
        type="button"
        class="rounded-md p-1 opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
        @click="onClose"
      >
        <X class="h-4 w-4" />
        <span class="sr-only">Close</span>
      </button>
    </div>
  </div>
</template>
