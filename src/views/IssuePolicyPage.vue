<script setup>
import { ref, reactive, computed } from 'vue'
import { useRoute } from 'vue-router'
import api from '../api'
import { t } from '../i18n'
import FormField from '../components/FormField.vue'
const route = useRoute()

// Yasmina only insures homes in Saudi Arabia, so the city is a list of Saudi cities.
// The names are in English, the same way the short address lookup returns them (e.g. "Riyadh").
const saudiCities = [
  'Riyadh', 'Jeddah', 'Makkah', 'Madinah', 'Dammam', 'Khobar', 'Dhahran', 'Jubail',
  'Al Ahsa', 'Qatif', 'Taif', 'Tabuk', 'Abha', 'Khamis Mushait', 'Buraidah', 'Unaizah',
  'Hail', 'Jazan', 'Najran', 'Yanbu', 'Al Kharj', 'Hafr Al Batin', 'Al Baha', 'Arar', 'Sakaka',
]

// Nationality is a 2-letter country code (ISO), e.g. SA = Saudi Arabia, JO = Jordan.
const countries = [
  { code: 'SA', name: 'Saudi Arabia' }, { code: 'JO', name: 'Jordan' }, { code: 'EG', name: 'Egypt' },
  { code: 'AE', name: 'United Arab Emirates' }, { code: 'KW', name: 'Kuwait' }, { code: 'BH', name: 'Bahrain' },
  { code: 'QA', name: 'Qatar' }, { code: 'OM', name: 'Oman' }, { code: 'YE', name: 'Yemen' },
  { code: 'SY', name: 'Syria' }, { code: 'LB', name: 'Lebanon' }, { code: 'PS', name: 'Palestine' },
  { code: 'IQ', name: 'Iraq' }, { code: 'SD', name: 'Sudan' }, { code: 'MA', name: 'Morocco' },
  { code: 'TN', name: 'Tunisia' }, { code: 'DZ', name: 'Algeria' }, { code: 'TR', name: 'Turkey' },
  { code: 'IN', name: 'India' }, { code: 'PK', name: 'Pakistan' }, { code: 'BD', name: 'Bangladesh' },
  { code: 'PH', name: 'Philippines' }, { code: 'ID', name: 'Indonesia' }, { code: 'GB', name: 'United Kingdom' },
  { code: 'US', name: 'United States' },
]
// 1. The insurer and the two values come from the "Choose" button on the prices page (the URL query).
const provider = route.query.provider || ''
const propertyCost = route.query.property_cost ? Number(route.query.property_cost) : null
const contentsCost = route.query.contents_cost ? Number(route.query.contents_cost) : null
// 2. All the form data in one object. Same shape and same keys as POST /api/policies.
const form = reactive({
  
personal_details: {
    
name: '',
    
name_ar: '',
    
gender: '',
    
email: '',
    
phone_number: '',
    
birthdate: '',
    
nationality: 'SA',
    
nationality_id: '',
  
},
  
building_details: {
    
building_type: '',
    
building_age: '',
    
apartment_size: '',
  
},
  
address: {
    
street_name: '',
    
building_number: '',
    
district_name: '',
    
city_name: '',
    
additional_number: '',
    
zip_code: '',
    
unit_number: '',
  
},
  
iban: '',
  
start_date: '',
  
has_agreed_to_terms_and_conditions: false,
})
// 3. Errors, keyed by field name, like Laravel sends them: { 'personal_details.email': ['...'] }
// If the short address lookup returns a city that is not in our list, add it, so it can still be selected.
const cityOptions = computed(() => {
  const city = form.address.city_name
  return city && !saudiCities.includes(city) ? [city, ...saudiCities] : saudiCities
})

const errors = ref({})
const message = ref('')      // one message at the top of the form
const loading = ref(false)   // true while we wait for the API (stops double-submit)
const policy = ref(null)     // the new policy, after success
// Helper: the first error message for one field, or '' if there is none.
function err(key) {
  
return errors.value[key]?.[0] || ''
}
// Tomorrow as "YYYY-MM-DD" (the start date must be tomorrow or later).
function tomorrow() {
  
const d = new Date()
  
d.setDate(d.getDate() + 1)
  
return d.toISOString().slice(0, 10)
}
// ---------- Short address lookup ----------
const shortAddress = ref('')
const addressError = ref('')
const addressLoading = ref(false)
async function lookup() {
  
addressError.value = ''
  
const code = shortAddress.value.trim().toUpperCase()
  
if (!/^[A-Z]{4}\d{4}$/.test(code)) {
    
addressError.value = t('Use 4 letters and 4 numbers, for example RRRD2929.')
    
return
  
}
  
addressLoading.value = true
  
try {
    
const res = await api.lookupAddress(code)
    
const a = res.data.data
    
// Fill the address boxes. unit_number is not returned, so the agent types it.
    
form.address.street_name = a.street_name || ''
    
form.address.building_number = a.building_number || ''
    
form.address.district_name = a.district || ''
    
form.address.city_name = a.city || ''
    
form.address.unit_number = a.unit_number || form.address.unit_number
    
form.address.additional_number = a.additional_number || ''
    
form.address.zip_code = a.zip_code || ''
  
} catch (e) {
    
if (e.response?.status === 404) {
      
addressError.value = t('Address not found. You can type the address by hand below.')
    
} else {
      
addressError.value = e.response?.data?.message || t('Lookup failed. Please try again.')
    
}
  
} finally {
    
addressLoading.value = false
  
}
}
// ---------- Check the form in the browser before sending ----------
function validate() {
  
const e = {}
  
const p = form.personal_details
  
const b = form.building_details
  
const a = form.address
  
const need = (key, value, text = t('This field is required.')) => {
    
if (value === '' || value === null || value === undefined) e[key] = [text]
  
}
  
need('personal_details.name', p.name)
  
need('personal_details.name_ar', p.name_ar)
  
need('personal_details.gender', p.gender)
  
need('personal_details.email', p.email)
  
need('personal_details.birthdate', p.birthdate)
  
need('personal_details.nationality', p.nationality)
  
need('personal_details.nationality_id', p.nationality_id)
  
if (!/^\+9665\d{8}$/.test(p.phone_number)) {
    
e['personal_details.phone_number'] = [t('Use +9665 and 8 numbers, for example +966512345678.')]
  
}
  
need('building_details.building_type', b.building_type)
  
need('building_details.building_age', b.building_age)
  
need('building_details.apartment_size', b.apartment_size)
  
for (const key of Object.keys(a)) need('address.' + key, a[key])
  
if (!/^SA\d{4}[A-Z0-9]{18}$/.test(form.iban.replaceAll(' ', '').toUpperCase())) {
    
e.iban = [t('IBAN must start with SA and have 24 characters.')]
  
}
  
if (!form.start_date || form.start_date < tomorrow()) {
    
e.start_date = [t('Start date must be tomorrow or later.')]
  
}
  
if (!form.has_agreed_to_terms_and_conditions) {
    
e.has_agreed_to_terms_and_conditions = [t('The customer must agree to the terms.')]
  
}
  
errors.value = e
  
return Object.keys(e).length === 0
}
// ---------- Send the form ----------
async function submit() {
  
message.value = ''
  
if (!validate()) {
    
message.value = t('Please fix the fields in red.')
    
return
  
}
  
loading.value = true
  
try {
    
const res = await api.issuePolicy({
      
insurance_provider: provider,
      
property_cost: propertyCost,
      
contents_cost: contentsCost,
      
...form,
      
iban: form.iban.replaceAll(' ', '').toUpperCase(),
    
})
    
policy.value = res.data.data
  
} catch (e) {
    
if (e.response?.status === 422) {
      
// Laravel (or Yasmina through Laravel) says which fields are wrong.
      
errors.value = e.response.data.errors || {}
      
message.value = e.response.data.message || t('Please fix the fields in red.')
    
} else {
      
// 503 (Yasmina down), 401, network error...
      
message.value = e.response?.data?.message || t('Something went wrong. Please try again.')
    
}
  
} finally {
    
loading.value = false
  
}
}
</script>
<template>
  
<!-- No insurer in the URL: the agent didn't come from the prices page. -->
  
<div v-if="!provider">
    
<p class="error">{{ t('Please choose an insurer first.') }}</p>
    
<RouterLink to="/prices">{{ t('Back to prices') }}</RouterLink>
  
</div>
  
<!-- After success: a short summary with the Pay button. -->
  
<div v-else-if="policy" class="box summary">
    
<h1>{{ t('Policy created ✅') }}</h1>
    
<p>{{ t('Customer') }}: <b>{{ policy.customer?.name }}</b></p>
    
<p>{{ t('Price') }}: <b>{{ policy.price }} {{ t('SAR') }}</b></p>
    
<p>{{ t('Status') }}: <b>{{ policy.status }}</b></p>
    
<a v-if="policy.payment_url" :href="policy.payment_url" class="pay">{{ t('Pay now') }}</a>

 
<p><RouterLink :to="`/policies/${policy.id}`">{{ t('Open the policy') }}</RouterLink></p>
  
</div>
  
<!-- The form. -->
  
<form v-else class="box" @submit.prevent="submit" novalidate>
    
<h1>{{ t('New policy') }}</h1>
    
<p class="muted">
      
{{ t('Insurer') }}: <b>{{ provider }}</b> ·
      
{{ t('Property') }}: {{ propertyCost || '-' }} {{ t('SAR') }} · {{ t('Contents') }}: {{ contentsCost || '-' }} {{ t('SAR') }}
      
· <RouterLink to="/prices">{{ t('change') }}</RouterLink>
    
</p>
    
<p v-if="message" class="error">{{ message }}</p>
    
<h2>{{ t('Customer') }}</h2>
    
<div class="grid">
      
<FormField label="Full name (English)" :error="err('personal_details.name')">
        
<input v-model="form.personal_details.name" />
      
</FormField>
      
<FormField label="Full name (Arabic)" :error="err('personal_details.name_ar')">
        
<input v-model="form.personal_details.name_ar" dir="rtl" />
      
</FormField>
      
<FormField label="Gender" :error="err('personal_details.gender')">
        
<select v-model="form.personal_details.gender">
          
<option value="">{{ t('Choose...') }}</option>
          
<option value="M">{{ t('Male') }}</option>
          
<option value="F">{{ t('Female') }}</option>
        
</select>
      
</FormField>
      
<FormField label="Birth date" :error="err('personal_details.birthdate')">
        
<input v-model="form.personal_details.birthdate" type="date" />
      
</FormField>
      
<FormField label="Email" :error="err('personal_details.email')">
        
<input v-model="form.personal_details.email" type="email" />
      
</FormField>
      
<FormField label="Phone" :error="err('personal_details.phone_number')">
        
<input v-model="form.personal_details.phone_number" placeholder="+966500000000" />
      
</FormField>
      
<FormField label="Nationality" :error="err('personal_details.nationality')">
        
<select v-model="form.personal_details.nationality">
          <option v-for="c in countries" :key="c.code" :value="c.code">{{ c.name }} ({{ c.code }})</option>
        </select>
      
</FormField>
      
<FormField label="National ID / Iqama" :error="err('personal_details.nationality_id')">
        
<input v-model="form.personal_details.nationality_id" />
      
</FormField>
    
</div>
    
<h2>{{ t('Building') }}</h2>
    
<div class="grid">
      
<FormField label="Building type" :error="err('building_details.building_type')">
        
<select v-model="form.building_details.building_type">
          
<option value="">{{ t('Choose...') }}</option>
          
<option value="apartment">{{ t('Apartment') }}</option>
          
<option value="villa">{{ t('Villa') }}</option>
          
<option value="private_accommodation">{{ t('Private accommodation') }}</option>
        
</select>
      
</FormField>
      
<FormField label="Building age (years)" :error="err('building_details.building_age')">
        
<input v-model.number="form.building_details.building_age" type="number" min="0" />
      
</FormField>
      
<FormField label="Size (m²)" :error="err('building_details.apartment_size')">
        
<input v-model.number="form.building_details.apartment_size" type="number" min="0" />
      
</FormField>
    
</div>
    
<h2>{{ t('Address') }}</h2>
    
<div class="lookup">
      
<FormField label="Short address (National Address code, e.g. RRRC7866)" :error="addressError">
        
<input v-model="shortAddress" placeholder="RRRD2929" @keydown.enter.prevent="lookup" />
      
</FormField>
      
<button type="button" :disabled="addressLoading" @click="lookup">
        
{{ addressLoading ? t('Looking...') : t('Look up') }}
      
</button>
    
</div>
    
<div class="grid">
      
<FormField label="Street" :error="err('address.street_name')">
        
<input v-model="form.address.street_name" />
      
</FormField>
      
<FormField label="Building number" :error="err('address.building_number')">
        
<input v-model="form.address.building_number" />
      
</FormField>
      
<FormField label="District" :error="err('address.district_name')">
        
<input v-model="form.address.district_name" />
      
</FormField>
      
<FormField label="City" :error="err('address.city_name')">
        
<select v-model="form.address.city_name">
          <option value="">{{ t('Choose...') }}</option>
          <option v-for="c in cityOptions" :key="c" :value="c">{{ c }}</option>
        </select>
      
</FormField>
      
<FormField label="Additional number" :error="err('address.additional_number')">
        
<input v-model="form.address.additional_number" />
      
</FormField>
      
<FormField label="Zip code" :error="err('address.zip_code')">
        
<input v-model="form.address.zip_code" />
      
</FormField>
      
<FormField label="Unit number" :error="err('address.unit_number')">
        
<input v-model="form.address.unit_number" />
      
</FormField>
    
</div>
    
<h2>{{ t('Policy') }}</h2>
    
<div class="grid">
      
<FormField label="IBAN" :error="err('iban')">
        
<input v-model="form.iban" placeholder="SA0000000000000000000000" />
      
</FormField>
      
<FormField label="Start date" :error="err('start_date')">
        
<input v-model="form.start_date" type="date" :min="tomorrow()" />
      
</FormField>
    
</div>
    
<label class="terms">
      
<input v-model="form.has_agreed_to_terms_and_conditions" type="checkbox" />
      
{{ t('The customer agrees to the terms and conditions') }}
    
</label>
    
<p v-if="err('has_agreed_to_terms_and_conditions')" class="error">
      
{{ err('has_agreed_to_terms_and_conditions') }}
    
</p>
    
<button type="submit" :disabled="loading">
      
{{ loading ? t('Creating policy...') : t('Create policy') }}
    
</button>
  
</form>
</template>
<style scoped>
.box { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); padding: 28px;
  box-shadow: var(--shadow); }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 16px; }
.lookup { display: flex; gap: 10px; align-items: flex-start; margin-bottom: 16px; max-width: 520px; }
.lookup > :first-child { flex: 1; }
.lookup button { margin-top: 27px; white-space: nowrap; }
h2 { font-size: 1rem; margin: 28px 0 14px; padding-bottom: 8px; border-bottom: 1px solid var(--border); color: var(--primary); }
.muted { color: var(--muted); background: var(--bg); padding: 10px 14px; border-radius: 8px; }
.terms { display: flex; gap: 10px; align-items: center; margin: 24px 0 12px; font-weight: 500; }
.terms input { width: auto; }
button[type='submit'] { padding: 12px 28px; font-size: 1rem; margin-top: 8px; }
.summary { max-width: 560px; }
.summary p { margin: 8px 0; }
.pay { display: inline-block; margin: 14px 0 6px; padding: 11px 24px; background: var(--primary); color: #fff;
  border-radius: 8px; text-decoration: none; font-weight: 700; }
.pay:hover { background: var(--primary-dark); text-decoration: none; }
@media (max-width: 600px) { .box { padding: 18px; } .lookup { max-width: none; } }
</style>
