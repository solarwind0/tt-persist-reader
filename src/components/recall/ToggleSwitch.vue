<script setup lang="ts">
withDefaults(
  defineProps<{
    checked: boolean;
    size?: 'md' | 'lg';
    label?: string;
    labelPosition?: 'left' | 'right';
    disabled?: boolean;
    inputClass?: string;
    ariaLabel?: string;
  }>(),
  {
    size: 'md',
    label: '',
    labelPosition: 'right',
    disabled: false,
    inputClass: '',
    ariaLabel: undefined,
  },
);

const emit = defineEmits<{
  change: [event: Event];
}>();

function onInputChange(e: Event) {
  emit('change', e);
}
</script>

<template>
  <label
    class="ttpr-switch"
    :class="[
      `is-${size}`,
      `is-label-${labelPosition}`,
      { 'is-checked': checked, 'is-disabled': disabled },
    ]"
  >
    <span
      v-if="labelPosition === 'left' && (label || $slots.default)"
      class="ttpr-switch-label"
    >
      <slot>{{ label }}</slot>
    </span>

    <span class="ttpr-switch-control">
      <input
        type="checkbox"
        role="switch"
        class="ttpr-switch-input"
        :class="inputClass"
        :checked="checked"
        :aria-checked="checked"
        :aria-label="ariaLabel"
        :disabled="disabled"
        @change="onInputChange"
      />
      <span class="ttpr-switch-track" aria-hidden="true">
        <span class="ttpr-switch-thumb" />
      </span>
    </span>

    <span
      v-if="labelPosition === 'right' && (label || $slots.default)"
      class="ttpr-switch-label"
    >
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>
