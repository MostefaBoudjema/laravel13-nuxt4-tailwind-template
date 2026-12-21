<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { computed } from "vue"
import { Primitive } from "reka-ui"
import { cn } from "@/lib/utils"
import { type ButtonVariants, buttonVariants } from "."

interface Props extends PrimitiveProps {
  variant?: ButtonVariants["variant"]
  size?: ButtonVariants["size"]
  class?: HTMLAttributes["class"]
  loading?: boolean
  disabled?: boolean
  to?: string | object
  href?: string
  target?: string
  rel?: string
}

const props = withDefaults(defineProps<Props>(), {
  as: "button",
})

const isLink = computed(() => !!(props.to || props.href))
const isDisabled = computed(() => props.disabled || props.loading)

const componentTag = computed(() => {
  if (props.to) return 'NuxtLink'
  if (props.href) return 'a'
  return props.as
})
</script>

<template>
  <component
    :is="componentTag"
    :to="to"
    :href="href"
    :target="target"
    :rel="rel"
    :disabled="isDisabled"
    :class="cn(buttonVariants({ variant, size }), props.class)"
  >
    <span
      v-if="loading"
      class="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
    />
    <slot />
  </component>
</template>
