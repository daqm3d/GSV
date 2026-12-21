ojk<template>
  <q-page class="page-container">
    <div class="page-header">
      <h1 class="page-title">{{ t('vehicles.title') }}</h1>
      <p class="page-subtitle">{{ t('vehicles.placeholder') }}</p>
    </div>

    <q-card flat bordered class="placeholder-card">
      <q-card-section class="placeholder-card__content">
        <q-icon name="directions_car" size="48px" color="primary" />
        <p class="placeholder-card__text">{{ t('vehicles.empty') }}</p>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>
