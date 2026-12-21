<template>
  <q-page class="page-container">
    <section class="hero-card">
      <p class="hero-card__eyebrow">{{ t('app.subtitle') }}</p>
      <h1 class="hero-card__title">{{ t('home.welcome') }}</h1>
      <p class="hero-card__description">{{ t('home.description') }}</p>
      <p class="hero-card__hint">{{ t('home.quickStart') }}</p>

      <div class="hero-card__actions">
        <q-btn color="primary" icon="directions_car" :label="t('nav.vehicles')" :to="{ name: 'vehicles' }" no-caps />
        <q-btn outline color="primary" icon="settings" :label="t('nav.settings')" :to="{ name: 'settings' }" no-caps />
      </div>
    </section>

    <section class="summary-grid" aria-label="summary">
      <article class="summary-card">
        <q-icon name="directions_car" size="28px" color="primary" />
        <h2 class="summary-card__title">{{ t('vehicles.title') }}</h2>
        <p class="summary-card__text">{{ t('vehicles.empty') }}</p>
      </article>

      <article class="summary-card">
        <q-icon name="build" size="28px" color="primary" />
        <h2 class="summary-card__title">{{ t('maintenances.title') }}</h2>
        <p class="summary-card__text">{{ t('maintenances.empty') }}</p>
      </article>
    </section>
  </q-page>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<style scoped>
.hero-card {
  background: linear-gradient(180deg, #ffffff 0%, #f0fdfa 100%);
  border: 1px solid #d9ece9;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06);
}

.hero-card__eyebrow {
  margin: 0 0 8px;
  color: #0f766e;
  font-weight: 700;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.hero-card__title {
  margin: 0;
  font-size: clamp(1.8rem, 4vw, 2.4rem);
  line-height: 1.2;
  color: #12363a;
}

.hero-card__description {
  margin: 12px 0 0;
  max-width: 640px;
  color: #355355;
  font-size: 1rem;
}

.hero-card__hint {
  margin: 8px 0 0;
  color: #5b6f70;
}

.hero-card__actions {
  margin-top: 20px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.summary-grid {
  margin-top: 20px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
}

.summary-card {
  background: #ffffff;
  border: 1px solid #e5eceb;
  border-radius: 14px;
  padding: 20px;
}

.summary-card__title {
  margin: 12px 0 6px;
  font-size: 1.1rem;
  color: #1f3b3d;
}

.summary-card__text {
  margin: 0;
  color: #5f6f70;
}
</style>
