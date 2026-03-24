<script setup lang="ts">
import { computed, useAttrs, useId } from 'vue'
import type { SemanticColor } from '../../../tokens'

defineOptions({ inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    modelValue?: boolean
    label?: string
    hint?: string
    errorMessage?: string
    disabled?: boolean
    color?: SemanticColor
  }>(),
  {
    modelValue: false,
    label: '',
    hint: '',
    errorMessage: '',
    disabled: false,
    color: 'primary',
  }
)

const attrs = useAttrs()
const uid = useId()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'change', value: boolean): void
}>()

const passthroughAttrs = computed(() => {
  const allowed: Record<string, unknown> = {}

  Object.entries(attrs).forEach(([key, value]) => {
    if (key.startsWith('data-') || key.startsWith('aria-') || key === 'id' || key === 'class' || key === 'style' || key === 'name') {
      allowed[key] = value
    }
  })

  if (!allowed.id) {
    allowed.id = `dui-checkbox-${uid}`
  }

  return allowed
})

const fieldId = computed(() => (passthroughAttrs.value.id as string) ?? `dui-checkbox-${uid}`)

function handleUpdate(value: boolean | null) {
  const boolValue = value ?? false
  emit('update:modelValue', boolValue)
  emit('change', boolValue)
}
</script>

<template>
  <div class="dui-checkbox">
    <v-checkbox
      v-bind="passthroughAttrs"
      class="dui-field__label"
      :id="fieldId"
      :model-value="modelValue"
      :label="label"
      :hint="hint"
      :persistent-hint="Boolean(hint)"
      :error="Boolean(errorMessage)"
      :error-messages="errorMessage || undefined"
      :disabled="disabled"
      density="compact"
      :color="color"
      hide-details="auto"
      @update:model-value="handleUpdate"
    />
  </div>
</template>

<style scoped>
.dui-checkbox {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--dui-space-xxs, 4px);
}
</style>
