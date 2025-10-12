<script lang="ts" setup>
import type { ToasterProps } from "vue-sonner"
import { Toaster as Sonner } from "vue-sonner"

const props = defineProps<ToasterProps>()
</script>

<template>
  <Sonner
    class="toaster group"
    v-bind="props"
    :style="{
      '--normal-bg': 'var(--foreground)',
      '--normal-text': 'var(--background)',
      '--normal-border': 'var(--border)',
      '--success-bg': 'var(--foreground)',
      '--success-text': 'var(--background)',
      '--error-bg': 'var(--foreground)',
      '--error-text': 'var(--background)',
      '--warning-bg': 'var(--foreground)',
      '--warning-text': 'var(--background)',
      '--info-bg': 'var(--foreground)',
      '--info-text': 'var(--background)',
    }"
  />
</template>
