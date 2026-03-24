<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import type { SemanticColor } from '../../../tokens'

defineOptions({ inheritAttrs: false })

type ButtonVariant = 'solid' | 'outlined' | 'text' | 'tonal'
type ButtonType = 'button' | 'submit' | 'reset'

const props = withDefaults(
  defineProps<{
    label?: string
    variant?: ButtonVariant
    color?: SemanticColor
    /** @deprecated use prependIcon */
    leadingIcon?: string
    /** @deprecated use appendIcon */
    trailingIcon?: string
    prependIcon?: string
    appendIcon?: string
    disabled?: boolean
    loading?: boolean
    block?: boolean
    rounded?: boolean
    type?: ButtonType
    ariaLabel?: string
  }>(),
  {
    label: '',
    variant: 'solid',
    color: 'primary',
    leadingIcon: undefined,
    trailingIcon: undefined,
    prependIcon: undefined,
    appendIcon: undefined,
    disabled: false,
    loading: false,
    block: false,
    rounded: false,
    type: 'button',
    ariaLabel: undefined,
  }
)

const attrs = useAttrs()

const passthroughAttrs = computed(() => {
  const allowed: Record<string, unknown> = {}

  Object.entries(attrs).forEach(([key, value]) => {
    if (key.startsWith('data-') || key.startsWith('aria-') || key === 'id' || key === 'class' || key === 'style') {
      allowed[key] = value
    }
  })

  return allowed
})

const emit = defineEmits<{
  (e: 'click', event: MouseEvent): void
}>()

const vuetifyVariant = computed(() => {
  switch (props.variant) {
    case 'outlined':
      return 'outlined'
    case 'text':
      return 'text'
    case 'tonal':
      return 'tonal'
    default:
      return 'flat'
  }
})

const resolvedPrependIcon = computed(() => props.prependIcon ?? props.leadingIcon)
const resolvedAppendIcon = computed(() => props.appendIcon ?? props.trailingIcon)

function handleClick(event: MouseEvent) {
  if (props.disabled || props.loading) return
  emit('click', event)
}
</script>

<template>
  <v-btn
    class="dui-base-button"
    v-bind="passthroughAttrs"
    :block="block"
    :color="color"
    :disabled="disabled || loading"
    :rounded="rounded"
    size="default"
    :variant="vuetifyVariant"
    :type="type"
    :aria-label="ariaLabel || label"
    @click="handleClick"
  >
    <slot name="prepend" />

    <template v-if="resolvedPrependIcon">
      <v-progress-circular
        v-if="loading"
        indeterminate
        size="18"
        width="3"
        class="dui-base-button__icon dui-base-button__icon--leading"
      />
      <v-icon v-else class="dui-base-button__icon dui-base-button__icon--leading" size="18">
        {{ resolvedPrependIcon }}
      </v-icon>
    </template>

    <slot>
      {{ label }}
    </slot>

    <template v-if="resolvedAppendIcon">
      <v-progress-circular
        v-if="loading"
        indeterminate
         size="18"
        width="3"
        class="dui-base-button__icon dui-base-button__icon--trailing"
      />
      <v-icon v-else class="dui-base-button__icon dui-base-button__icon--trailing" size="18">
        {{ resolvedAppendIcon }}
      </v-icon>
    </template>

    <slot name="append" />
  </v-btn>
</template>

<style scoped>
.dui-base-button {
  text-transform: none;
  border-radius: var(--dui-radius-sm);
  letter-spacing: 0;
}

.dui-base-button.v-btn--variant-flat:not(.v-btn--disabled) {
  box-shadow: var(--dui-elevation-sm, 0 1px 2px rgba(26, 29, 36, 0.06));
}

.dui-base-button__icon {
  display: inline-flex;
  align-items: center;
}

.dui-base-button__icon--leading {
  margin-right: var(--dui-space-xs, 8px);
}

.dui-base-button__icon--trailing {
  margin-left: var(--dui-space-xs, 8px);
}
</style>
