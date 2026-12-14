<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '../api'
import { t } from '../i18n'
import InsurerCard from '../components/InsurerCard.vue'
const propertyCost = ref('')
const contentsCost = ref('')
const insurers = ref([])
const loading = ref(false)
const error = ref('')
const router = useRouter()
async function search() {

    error.value = ''

    if (!propertyCost.value && !contentsCost.value) {

        error.value = t('Enter the property value, the contents value, or both.')

        return

    }

    loading.value = true

    insurers.value = []

    try {

        const res = await api.getPrices({

            property_cost: propertyCost.value || undefined,

            contents_cost: contentsCost.value || undefined,

        })

        insurers.value = res.data.data

    } catch (e) {

        error.value = e.response?.data?.message || t('Could not load prices. Please try again.')

    } finally {

        loading.value = false

    }
}
function choose(insurer) {

    router.push({

        path: '/policies/new',

        query: {

            provider: insurer.id,

            property_cost: propertyCost.value || undefined,

            contents_cost: contentsCost.value || undefined,

        },

    })
}
</script>
<template>

    <h1>{{ t('Compare prices') }}</h1>

    <form class="search" @submit.prevent="search">

        <label>{{ t('Property value (SAR)') }}

            <input v-model="propertyCost" type="number" min="1" placeholder="e.g. 500000" />

        </label>

        <label>{{ t('Contents value (SAR)') }}

            <input v-model="contentsCost" type="number" min="1" placeholder="e.g. 100000" />

        </label>

        <button :disabled="loading">{{ loading ? t('Loading...') : t('Get prices') }}</button>

    </form>

    <p v-if="error" class="error">

        {{ error }}

        <button v-if="!loading && (propertyCost || contentsCost)" @click="search">{{ t('Try again') }}</button>

    </p>

    <div class="cards">

        <InsurerCard v-for="insurer in insurers" :key="insurer.id" :insurer="insurer" @select="choose" />

    </div>
</template>
<style scoped>
.search { display: grid; grid-template-columns: 1fr 1fr auto; gap: 14px; align-items: end; margin-bottom: 20px;
  background: var(--card); padding: 20px; border: 1px solid var(--border); border-radius: var(--radius); box-shadow: var(--shadow); }
.search label { display: flex; flex-direction: column; gap: 6px; font-weight: 600; font-size: 0.9rem; }
.search button { padding: 10px 22px; }
.cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(270px, 1fr)); gap: 18px; }
@media (max-width: 640px) { .search { grid-template-columns: 1fr; } }
</style>
