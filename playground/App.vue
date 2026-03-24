<script setup lang="ts">
import { ref } from 'vue'
import { BaseButton, BaseCheckbox, BaseRadio, BaseSelect, BaseSwitch, BaseTextarea, BaseTextField, BaseDialog, BaseSidebar, BaseCard } from '../src'

const email = ref('')
const name = ref('')
const saving = ref(false)
const bio = ref('')
const role = ref<string | null>(null)
const roleOptions = [
  { label: 'Product Manager', value: 'pm' },
  { label: 'Designer', value: 'design' },
  { label: 'Engineer', value: 'eng' },
]
const marketingOptIn = ref(false)
const notifications = ref(false)
const priority = ref('medium')

function handleLoading() {
  if (saving.value) return
  saving.value = true
  setTimeout(() => {
    saving.value = false
  }, 5000)
}

const isDialogOpen = ref(false)
const dialogSaving = ref(false)
const isSidebarOpen = ref(false)
const sidebarSaving = ref(false)
const department = ref<string | null>(null)

function handleDialogSave() {
  dialogSaving.value = true
  setTimeout(() => {
    dialogSaving.value = false
    isDialogOpen.value = false
  }, 1000)
}

function handleSidebarSave() {
  sidebarSaving.value = true
  setTimeout(() => {
    sidebarSaving.value = false
    isSidebarOpen.value = false
  }, 1000)
}
</script>

<template>
  <v-app>
    <main class="playground-shell">
      <header>
        <div>
          <p class="eyebrow">Dashboard UI</p>
          <h1>Playground</h1>
          <p>Use this sandbox to validate component APIs before publishing the package.</p>
        </div>
        <div class="actions">
          <BaseButton variant="text" label="Secondary" color="primary" />
          <BaseButton label="Primary action" />
        </div>
      </header>

      <BaseCard title="Data Overview" subtitle="Quick snapshot of incoming metrics" flat>
        <template #header-append>
          <BaseButton variant="outlined" label="Refresh" size="sm" />
        </template>
        <p>This is a fully featured Dashboard style <code>BaseCard</code>. Cards like this are commonly used heavily
          within
          analytical sections.</p>
        <template #actions>
          <BaseButton variant="tonal" label="Dismiss" />
          <BaseButton color="primary" label="Save Layout" />
        </template>
      </BaseCard>

      <BaseCard title="Form controls" flat>
        <div class="demo-section">
          <div class="grid">
            <BaseTextField v-model="name" label="Name" placeholder="Alex Chen" />
            <BaseTextField v-model="email" label="Work email" placeholder="you@example.com" type="email"
              autocomplete="email" />
          </div>
          <div class="grid">
            <BaseTextField label="Standard field" placeholder="Single size now" />
            <BaseTextField label="With hint" placeholder="Same height" hint="Uniform compact density" />
          </div>
          <div class="grid">
            <BaseTextField label="Search" placeholder="Search accounts...">
              <template #prepend-inner>
                <v-icon size="20">mdi-magnify</v-icon>
              </template>
            </BaseTextField>
          </div>
          <div class="grid">
            <BaseSelect v-model="role" :clearable="true" label="Role" placeholder="Select role" :items="roleOptions" />
            <BaseSelect label="Country" placeholder="Select country"
              :items="[{ label: 'USA', value: 'us' }, { label: 'Canada', value: 'ca' }]">
              <template #prepend-inner>
                <v-icon size="20">mdi-map-marker</v-icon>
              </template>
            </BaseSelect>
            <BaseTextarea v-model="bio" label="Bio" placeholder="Tell us about yourself" :rows="2" />
          </div>
          <div class="grid grid--stacked">
            <BaseCheckbox v-model="marketingOptIn" label="Marketing emails" hint="Get product updates" />
            <BaseSwitch v-model="notifications" label="Enable notifications" />
            <BaseRadio v-model="priority" label="Priority" :options="[
              { label: 'Low', value: 'low' },
              { label: 'Medium', value: 'medium' },
              { label: 'High', value: 'high' },
            ]" />
          </div>
        </div>
        <template #footer>
          <BaseButton variant="tonal" label="Cancel" color="primary" />
          <BaseButton label="Save" :disabled="saving" color="info" :loading="saving" prepend-icon="mdi-content-save"
            @click="handleLoading" />
          <BaseButton label="Save" :disabled="saving" :loading="saving" append-icon="mdi-check"
            @click="handleLoading" />
          <BaseButton label="Save" color="success" :disabled="saving" :loading="saving" prepend-icon="mdi-content-save"
            @click="handleLoading" />
          <BaseButton label="Next" variant="outlined" append-icon="mdi-arrow-right" />
        </template>
      </BaseCard>

      <BaseCard title="Overlays" >
        <div class="demo-section">
          <div class="actions">
            <BaseButton label="Open Dialog" @click="isDialogOpen = true" />
            <BaseButton variant="outlined" label="Open Sidebar" @click="isSidebarOpen = true" />
          </div>

          <BaseDialog v-model="isDialogOpen" title="Delete Campaign" :max-width="550">
            <template #prepend>
              <v-icon color="error" size="24">mdi-alert-circle</v-icon>
            </template>
            <p>Are you sure you want to delete this campaign? This action cannot be undone.</p>
            <template #actions>
              <BaseButton variant="text" label="Cancel" @click="isDialogOpen = false" />
              <BaseButton color="error" label="Delete" :loading="dialogSaving" @click="handleDialogSave" />
            </template>
          </BaseDialog>

          <BaseSidebar v-model="isSidebarOpen" title="Edit User Profile">
            <template #prepend>
              <v-icon color="primary" size="24">mdi-account-edit</v-icon>
            </template>
            <div class="grid grid--stacked">
              <BaseTextField label="Full Name" placeholder="Alex Chen" />
              <BaseTextField label="Email" placeholder="alex@example.com" />
              <BaseSelect v-model="department" label="Department" placeholder="Select"
                :items="[{ label: 'Engineering', value: 'eng' }, { label: 'Design', value: 'design' }]" />
            </div>
            <template #actions>
              <BaseButton variant="text" label="Cancel" @click="isSidebarOpen = false" />
              <BaseButton color="primary" label="Save Changes" :loading="sidebarSaving" @click="handleSidebarSave" />
            </template>
          </BaseSidebar>
        </div>
      </BaseCard>
    </main>
  </v-app>
</template>

<style scoped>
.playground-shell {
  max-width: 1100px;
  margin: 0 auto;
  padding: var(--dui-space-xl) var(--dui-space-lg);
  display: flex;
  flex-direction: column;
  gap: var(--dui-space-lg);
}

header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--dui-space-md);
}

.actions {
  display: flex;
  gap: var(--dui-space-sm);
  align-items: center;
}

.demo-section {
  display: flex;
  flex-direction: column;
  gap: var(--dui-space-md);
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--dui-space-md);
  align-items: start;
}

.grid--stacked {
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
}

h1 {
  margin: 0;
  font-size: var(--dui-font-size-xl);
  font-weight: var(--dui-font-weight-semibold);
}



.eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-size: 12px;
  margin: 0;
  color: var(--dui-color-muted);
  font-weight: var(--dui-font-weight-medium);
}

p {
  margin: 4px 0 0;
}

@media (max-width: 768px) {
  .playground-shell {
    padding: var(--dui-space-lg);
  }

  header {
    flex-direction: column;
    align-items: flex-start;
  }

  .actions {
    width: 100%;
    justify-content: flex-end;
  }
}
</style>
