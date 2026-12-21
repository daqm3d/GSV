<template>
  <q-page class="page-container">
    <div class="page-header">
      <h1 class="page-title">{{ t('settings.title') }}</h1>
      <p class="page-subtitle">{{ t('settings.languageHint') }}</p>
    </div>

    <q-card flat bordered class="settings-card">
      <q-card-section>
        <div class="settings-field">
          <label class="settings-field__label" for="language-select">{{ t('settings.language') }}</label>
          <q-select
            id="language-select"
            v-model="selectedLocale"
            :options="localeOptions"
            emit-value
            map-options
            outlined
            dense
            class="settings-field__control"
            @update:model-value="onLocaleChange"
          />
        </div>
      </q-card-section>

      <q-separator />

      <q-card-section>
        <div class="offline-note">
          <q-icon name="cloud_off" size="22px" color="primary" />
          <div>
            <p class="offline-note__title">{{ t('settings.offlineTitle') }}</p>
            <p class="offline-note__text">{{ t('settings.offlineDescription') }}</p>
          </div>
        </div>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { LOCALE_STORAGE_KEY } from '@/boot/i18n'

const { locale, t } = useI18n({ useScope: 'global' })

const selectedLocale = ref(locale.value)

const localeOptions = computed(() => [
  { label: t('settings.spanish'), value: 'es' },
  { label: t('settings.english'), value: 'en' }
])

function onLocaleChange(value) {
  locale.value = value
  localStorage.setItem(LOCALE_STORAGE_KEY, value)
}
</script>

<style scoped>
.settings-card {
  max-width: 720px;
  border-radius: 14px;
}

.settings-field {
  display: grid;
  gap: 8px;
  max-width: 320px;
}

.settings-field__label {
  font-weight: 600;
  color: #294243;
}

.settings-field__control {
  width: 100%;
}

.offline-note {
  display: flex;
  gap: 12px;
  align-items: flex-start;
}

.offline-note__title {
  margin: 0;
  font-weight: 600;
  color: #1f3b3d;
}

.offline-note__text {
  margin: 4px 0 0;
  color: #5f6f70;
}
</style>
