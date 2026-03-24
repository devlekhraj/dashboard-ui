<script setup lang="ts">
import { computed, useAttrs, useId } from 'vue'
import type { SemanticColor } from '../../../tokens'

defineOptions({ inheritAttrs: false })

type RadioOption = { label: string; value: string | number }

const props = withDefaults(
  defineProps<{
    modelValue?: string | number | null
    label?: string
    options?: RadioOption[]
    hint?: string
    errorMessage?: string
    disabled?: boolean
    color?: SemanticColor
  }>(),
  {
    modelValue: null,
    label: '',
    options: () => [],
    hint: '',
    errorMessage: '',
    disabled: false,
    color: 'primary',
  }
)

const attrs = useAttrs()
const uid = useId()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number | null): void
  (e: 'change', value: string | number | null): void
}>()

const passthroughAttrs = computed(() => {
  const allowed: Record<string, unknown> = {}

  Object.entries(attrs).forEach(([key, value]) => {
    if (key.startsWith('data-') || key.startsWith('aria-') || key === 'id' || key === 'class' || key === 'style' || key === 'name') {
      allowed[key] = value
    }
  })

  if (!allowed.id) {
    allowed.id = `dui-radio-${uid}`
  }

  return allowed
})

const fieldId = computed(() => (passthroughAttrs.value.id as string) ?? `dui-radio-${uid}`)

function handleUpdate(value: string | number | null) {
  emit('update:modelValue', value)
  emit('change', value)
}
</script>

<template>
  <div class="dui-radio">
    <label v-if="label" class="dui-field__label" :for="fieldId">
      {{ label }}
    </label>

    <v-radio-group
      v-bind="passthroughAttrs"
      class="dui-radio__group"
      :id="fieldId"
      :model-value="modelValue"
      :disabled="disabled"
      :color="color"
      :hint="hint"
      :persistent-hint="Boolean(hint)"
      :error="Boolean(errorMessage)"
      :error-messages="errorMessage || undefined"
      density="compact"
      hide-details="auto"
      @update:model-value="handleUpdate"
    >
      <v-radio
        v-for="option in options"
        class="dui-radio__option"
        :key="option.value"
        :label="option.label"
        :value="option.value"
      />
    </v-radio-group>
  </div>
</template>

<style scoped>
.dui-radio {
  display: flex;
  flex-direction: column;
  gap: var(--dui-space-xxs, 4px);
}

.dui-radio__group :deep(.v-input__control) {
  padding-inline-start: var(--dui-space-md, 16px);
}

.dui-radio__group :deep(.v-selection-control) {
  margin: 0;
  font-size: var(--dui-font-size-sm);
  
}


</style>
