<script setup lang="ts">
import { computed, useAttrs, useId } from 'vue'
import type { SemanticColor } from '../../../tokens'

defineOptions({ inheritAttrs: false })

type TextFieldVariant = 'filled' | 'outlined'

const props = withDefaults(
  defineProps<{
    modelValue?: string | number | null
    label?: string
    placeholder?: string
    hint?: string
    errorMessage?: string
    disabled?: boolean
    readonly?: boolean
    required?: boolean
    variant?: TextFieldVariant
    color?: SemanticColor
    type?: string
    clearable?: boolean
    autocomplete?: string
  }>(),
  {
    modelValue: '',
    label: '',
    placeholder: '',
    hint: '',
    errorMessage: '',
    disabled: false,
    readonly: false,
    required: false,
    variant: 'outlined',
    color: 'primary',
    type: 'text',
    clearable: false,
    autocomplete: 'off',
  }
)

const attrs = useAttrs()
const uid = useId()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number | null): void
  (e: 'blur', event: FocusEvent): void
  (e: 'focus', event: FocusEvent): void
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
    allowed.id = `dui-text-field-${uid}`
  }

  return allowed
})

const fieldId = computed(() => (passthroughAttrs.value.id as string) ?? `dui-text-field-${uid}`)

function handleUpdate(value: string | number | null) {
  emit('update:modelValue', value)
  emit('change', value)
}

function handleFocus(event: FocusEvent) {
  emit('focus', event)
}

function handleBlur(event: FocusEvent) {
  emit('blur', event)
}
</script>

<template>
  <div class="dui-text-field">
    <label v-if="label" class="dui-field__label" :for="fieldId">
      {{ label }}
    </label>

    <v-text-field v-bind="passthroughAttrs" class="dui-text-field__input" :id="fieldId" :model-value="modelValue ?? ''"
      :placeholder="placeholder" :hint="hint" :persistent-hint="Boolean(hint)" :error="Boolean(errorMessage)"
      :error-messages="errorMessage || undefined" :disabled="disabled" :readonly="readonly" :required="required"
      :variant="variant" density="compact" :color="color" :type="type" :clearable="clearable"
      :autocomplete="autocomplete" hide-details="auto" @update:model-value="handleUpdate" @focus="handleFocus"
      @blur="handleBlur">
      <template #prepend>
        <slot name="prepend" />
      </template>
      <template #append>
        <slot name="append" />
      </template>
      <template #append-inner>
        <slot name="append-inner" />
      </template>
      <template #prepend-inner>
        <slot name="prepend-inner" />
      </template>
    </v-text-field>
  </div>
</template>

<style scoped>
.dui-text-field {
  display: flex;
  flex-direction: column;
  gap: var(--dui-space-xxs, 4px);
  border-radius: var(--dui-radius-sm);
  width: 100%;
}

.dui-text-field__input {
  width: 100%;
}

.dui-text-field__input :deep(.v-field) {
  margin: 0;
  border-radius: var(--dui-radius-sm);
  padding: 0 10px;
}

.dui-text-field__input :deep(input) {
  font-size: var(--dui-font-size-sm);

}


</style>
