<template>
  <q-layout view="hHh LpR fFf" class="app-layout">
    <q-header elevated class="app-header">
      <q-toolbar>
        <q-btn
          flat
          dense
          round
          icon="menu"
          aria-label="Menu"
          @click="toggleLeftDrawer"
        />

        <q-toolbar-title class="app-toolbar-title">
          {{ t('app.title') }}
        </q-toolbar-title>

        <q-btn
          flat
          round
          dense
          icon="settings"
          :to="{ name: 'settings' }"
          :aria-label="t('nav.settings')"
        />
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered class="app-drawer">
      <div class="drawer-brand">
        <div class="drawer-brand__title">{{ t('app.title') }}</div>
        <div class="drawer-brand__subtitle">{{ t('app.subtitle') }}</div>
      </div>

      <q-separator />

      <q-list padding>
        <q-item
          v-for="item in navItems"
          :key="item.name"
          clickable
          v-ripple
          :to="item.to"
          :active="route.name === item.name"
          active-class="nav-item--active"
        >
          <q-item-section avatar>
            <q-icon :name="item.icon" />
          </q-item-section>
          <q-item-section>
            <q-item-label>{{ t(item.label) }}</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

const { t } = useI18n()
const route = useRoute()

const navItems = [
  { name: 'home', label: 'nav.home', icon: 'dashboard', to: { name: 'home' } },
  { name: 'vehicles', label: 'nav.vehicles', icon: 'directions_car', to: { name: 'vehicles' } },
  { name: 'maintenances', label: 'nav.maintenances', icon: 'build', to: { name: 'maintenances' } },
  { name: 'settings', label: 'nav.settings', icon: 'settings', to: { name: 'settings' } }
]

const leftDrawerOpen = ref(false)

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}
</script>

<style scoped>
.app-header {
  background: linear-gradient(135deg, #0f766e, #155e75);
}

.app-toolbar-title {
  font-weight: 700;
  letter-spacing: 0.2px;
}

.drawer-brand {
  padding: 20px 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.drawer-brand__title {
  font-size: 1.1rem;
  font-weight: 700;
  color: #134e4a;
}

.drawer-brand__subtitle {
  font-size: 0.85rem;
  color: #5f6f6d;
  line-height: 1.3;
}

.nav-item--active {
  color: #0f766e;
  background: rgba(15, 118, 110, 0.1);
  font-weight: 600;
}
</style>
