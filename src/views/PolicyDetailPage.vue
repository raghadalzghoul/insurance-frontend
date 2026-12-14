<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import api from '../api'
import { t } from '../i18n'
import StatusBadge from '../components/StatusBadge.vue'
const route = useRoute()
const id = route.params.id     // from the URL /policies/5  ->  "5"
const policy = ref(null)
const loading = ref(false)
const refreshing = ref(false)
const error = ref('')
// Turn "building_type" into "Building type".
function nice(key) {
  
const text = key.replaceAll('_', ' ')
  
return text.charAt(0).toUpperCase() + text.slice(1)
}
function messageFor(e) {
  
if (e.response?.status === 403) return t('You are not allowed to open this policy.')
  
if (e.response?.status === 404) return t('This policy does not exist.')
  
return e.response?.data?.message || t('Could not load the policy. Please try again.')
}
async function load() {
  
error.value = ''
  
loading.value = true
  
try {
    
const res = await api.getPolicy(id)
    
policy.value = res.data.data
  
} catch (e) {
    
error.value = messageFor(e)
  
} finally {
    
loading.value = false
  
}
}
// Ask Laravel to read the policy again from Yasmina and save the new data.
async function refresh() {
  
error.value = ''
  
refreshing.value = true
  
try {
    
const res = await api.refreshPolicy(id)
    
policy.value = res.data.data
  
} catch (e) {
    
error.value = messageFor(e)
  
} finally {
    
refreshing.value = false
  
}
}

// ---- Supporting documents (for example a copy of the customer ID) ----
const documents = ref([])
const selectedFile = ref(null)
const fileInput = ref(null)
const uploading = ref(false)
const uploadError = ref('')
const uploadOk = ref('')
const MAX_BYTES = 5 * 1024 * 1024
const ALLOWED = ['application/pdf', 'image/jpeg', 'image/png']

async function loadDocuments() {
  try {
    const res = await api.listDocuments(id)
    documents.value = res.data.data
  } catch (e) {
    documents.value = []
  }
}

function onFileChange(event) {
  uploadError.value = ''
  uploadOk.value = ''
  selectedFile.value = event.target.files[0] || null
}

// Quick check in the browser. Laravel checks again, because the browser can be skipped.
function checkFile(file) {
  if (!file) return t('Please choose a file first.')
  if (!ALLOWED.includes(file.type)) return t('The file must be a PDF, JPG or PNG.')
  if (file.size > MAX_BYTES) return t('The file must not be bigger than 5 MB.')
  return ''
}

async function upload() {
  uploadOk.value = ''
  uploadError.value = checkFile(selectedFile.value)
  if (uploadError.value) return
  uploading.value = true
  try {
    const res = await api.uploadDocument(id, selectedFile.value)
    documents.value.unshift(res.data.data)
    uploadOk.value = t('File uploaded ✅')
    selectedFile.value = null
    if (fileInput.value) fileInput.value.value = ''
  } catch (e) {
    const fieldError = e.response?.data?.errors?.document?.[0]
    uploadError.value = fieldError ? t(fieldError) : (e.response?.data?.message || t('Could not upload the file. Please try again.'))
  } finally {
    uploading.value = false
  }
}

async function download(doc) {
  uploadError.value = ''
  try {
    const res = await api.downloadDocument(id, doc.id)
    const url = URL.createObjectURL(res.data)
    const link = document.createElement('a')
    link.href = url
    link.download = doc.name
    link.click()
    URL.revokeObjectURL(url)
  } catch (e) {
    uploadError.value = t('Could not download the file. Please try again.')
  }
}

function sizeText(bytes) {
  return bytes >= 1024 * 1024 ? (bytes / 1024 / 1024).toFixed(1) + ' MB' : Math.ceil(bytes / 1024) + ' KB'
}

load()
loadDocuments()
</script>
<template>
  
<RouterLink to="/policies">{{ t('← All policies') }}</RouterLink>
  
<p v-if="loading">{{ t('Loading...') }}</p>
  
<p v-if="error" class="error">
    
{{ error }}
    
<button v-if="!loading && !refreshing" @click="policy ? refresh() : load()">{{ t('Try again') }}</button>
  
</p>
  
<div v-if="policy" class="box">
    
<div class="head">
      
<h1>{{ t('Policy') }} #{{ policy.id }}</h1>
      
<button :disabled="refreshing" @click="refresh">
        
{{ refreshing ? t('Refreshing...') : t('Refresh from Yasmina') }}
      
</button>
    
</div>
    
<p>{{ t('Status') }}: <StatusBadge :status="policy.status" /></p>
    
<p>{{ t('Insurer') }}: <b>{{ policy.insurance_provider }}</b></p>
    
<p>{{ t('Price') }}: <b>{{ policy.price }} {{ t('SAR') }}</b></p>
    
<p>{{ t('Yasmina id') }}: {{ policy.yasmina_id }}</p>
    
<p>{{ t('Created') }}: {{ policy.created_at?.slice(0, 10) }}<span v-if="policy.agent"> {{ t('by') }} {{ policy.agent.name }}</span></p>
    
<p class="links">
      
<a v-if="policy.status !== 'paid' && policy.payment_url" :href="policy.payment_url">{{ t('Pay now') }}</a>
      
<a v-if="policy.policy_document_url" :href="policy.policy_document_url" target="_blank">{{ t('Policy document') }}</a>
      
<a v-if="policy.invoice_url" :href="policy.invoice_url" target="_blank">{{ t('Invoice') }}</a>
      
<span v-if="!policy.policy_document_url && !policy.invoice_url" class="muted">
        
{{ t('No documents yet. They appear after payment (press Refresh).') }}
      
</span>
    
</p>
    
<!-- The saved customer, building and address data, shown as label: value. -->
    
<section>
      <h2>{{ t('Customer') }}</h2>
      <dl>
        <template v-for="(value, key) in policy.customer" :key="key">
          <dt>{{ t(nice(key)) }}</dt>
          <dd>{{ value ?? '-' }}</dd>
        </template>
      </dl>
    </section>

    <section>
      <h2>{{ t('Property') }}</h2>
      <dl>
        <template v-for="(value, key) in policy.property" :key="key">
          <template v-if="key !== 'address'">
            <dt>{{ t(nice(key)) }}</dt>
            <dd>{{ value ?? '-' }}</dd>
          </template>
        </template>
      </dl>
    </section>

    <section v-if="policy.property?.address">
      <h2>{{ t('Address') }}</h2>
      <dl>
        <template v-for="(value, key) in policy.property.address" :key="key">
          <dt>{{ t(nice(key)) }}</dt>
          <dd>{{ value ?? '-' }}</dd>
        </template>
      </dl>
    </section>

    <section>
      <h2>{{ t('Supporting documents') }}</h2>
      <p class="muted">{{ t('Upload a copy of the customer ID or another document (PDF, JPG or PNG, up to 5 MB).') }}</p>
      <div class="upload">
        <input ref="fileInput" type="file" accept=".pdf,.jpg,.jpeg,.png" @change="onFileChange" />
        <button :disabled="uploading" @click="upload">
          {{ uploading ? t('Uploading...') : t('Upload') }}
        </button>
      </div>
      <p v-if="uploadError" class="error">{{ uploadError }}</p>
      <p v-if="uploadOk" class="ok">{{ uploadOk }}</p>
      <ul v-if="documents.length" class="docs">
        <li v-for="doc in documents" :key="doc.id">
          <span>{{ doc.name }} <span class="muted">({{ sizeText(doc.size) }}, {{ doc.created_at?.slice(0, 10) }})</span></span>
          <button class="link" @click="download(doc)">{{ t('Download') }}</button>
        </li>
      </ul>
      <p v-else class="muted">{{ t('No documents uploaded yet.') }}</p>
    </section>
  
</div>
</template>
<style scoped>
.box { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); padding: 28px;
  margin-top: 14px; box-shadow: var(--shadow); }
.head { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;
  padding-bottom: 14px; margin-bottom: 8px; border-bottom: 1px solid var(--border); }
.head h1 { margin: 0; }
.links { display: flex; gap: 18px; flex-wrap: wrap; padding: 12px 14px; background: var(--bg); border-radius: 8px; }
.muted { color: var(--muted); }
h2 { font-size: 1rem; margin: 26px 0 10px; color: var(--primary); }
dl { display: grid; grid-template-columns: 200px 1fr; gap: 0; margin: 0; border: 1px solid var(--border); border-radius: 10px; overflow: hidden; }
dt, dd { padding: 9px 14px; border-bottom: 1px solid var(--border); margin: 0; }
dt { color: var(--muted); background: #f9fafb; font-size: 0.9rem; }
dl > :nth-last-child(-n + 2) { border-bottom: 0; }
.upload { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
.ok { color: #15803d; }
.docs { list-style: none; padding: 0; margin: 12px 0 0; border: 1px solid var(--border); border-radius: 10px; }
.docs li { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 9px 14px; border-bottom: 1px solid var(--border); }
.docs li:last-child { border-bottom: 0; }
.link { background: none; border: 0; color: var(--primary); cursor: pointer; padding: 0; text-decoration: underline; }
@media (max-width: 600px) { .box { padding: 18px; } dl { grid-template-columns: 1fr; } dt { border-bottom: 0; padding-bottom: 2px; } }
</style>
