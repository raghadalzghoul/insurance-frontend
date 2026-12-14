// Very small translation helper: English text is the key, Arabic is the value.
// t('Sign in') gives 'Sign in' in English and 'تسجيل الدخول' in Arabic.
import { ref } from 'vue'

const ar = {
  // menu and common
  'New quote': 'عرض سعر جديد',
  'Policies': 'الوثائق',
  'Report': 'التقرير',
  'Sign out': 'تسجيل الخروج',
  'manager': 'مدير',
  'agent': 'وكيل',
  'Loading...': 'جارٍ التحميل...',
  'Try again': 'حاول مرة أخرى',
  'Something went wrong. Please try again.': 'حدث خطأ. حاول مرة أخرى.',
  'SAR': 'ر.س',
  'Status': 'الحالة',
  'Price': 'السعر',
  'Insurer': 'شركة التأمين',
  'Customer': 'العميل',
  'Paid': 'مدفوعة',
  'Awaiting payment': 'بانتظار الدفع',
  'Pay now': 'ادفع الآن',
  'Policy document': 'مستند الوثيقة',
  'Invoice': 'الفاتورة',
  'Choose...': 'اختر...',

  // sign in
  'Sign in': 'تسجيل الدخول',
  'Signing in...': 'جارٍ تسجيل الدخول...',
  'Email': 'البريد الإلكتروني',
  'Password': 'كلمة المرور',
  'Please enter your email and password.': 'أدخل البريد الإلكتروني وكلمة المرور.',

  // prices
  'Compare prices': 'مقارنة الأسعار',
  'Property value (SAR)': 'قيمة العقار (ر.س)',
  'Contents value (SAR)': 'قيمة المحتويات (ر.س)',
  'Get prices': 'عرض الأسعار',
  'Enter the property value, the contents value, or both.': 'أدخل قيمة العقار أو قيمة المحتويات أو الاثنين.',
  'Could not load prices. Please try again.': 'تعذّر تحميل الأسعار. حاول مرة أخرى.',
  'Deductible': 'مبلغ التحمّل',
  'min': 'الحد الأدنى',
  'Choose': 'اختيار',

  // new policy
  'Please choose an insurer first.': 'اختر شركة التأمين أولاً.',
  'Back to prices': 'العودة للأسعار',
  'Policy created ✅': 'تم إنشاء الوثيقة ✅',
  'Open the policy': 'فتح الوثيقة',
  'New policy': 'وثيقة جديدة',
  'Property': 'العقار',
  'Contents': 'المحتويات',
  'change': 'تغيير',
  'Full name (English)': 'الاسم الكامل (بالإنجليزي)',
  'Full name (Arabic)': 'الاسم الكامل (بالعربي)',
  'Gender': 'الجنس',
  'Male': 'ذكر',
  'Female': 'أنثى',
  'Birth date': 'تاريخ الميلاد',
  'Phone': 'الجوال',
  'Nationality': 'الجنسية',
  'National ID / Iqama': 'رقم الهوية / الإقامة',
  'Building': 'المبنى',
  'Building type': 'نوع المبنى',
  'Apartment': 'شقة',
  'Villa': 'فيلا',
  'Private accommodation': 'سكن خاص',
  'Building age (years)': 'عمر المبنى (سنوات)',
  'Size (m²)': 'المساحة (م²)',
  'Address': 'العنوان',
  'Short address (National Address code, e.g. RRRC7866)': 'العنوان المختصر (رمز العنوان الوطني، مثل RRRC7866)',
  'Look up': 'بحث',
  'Looking...': 'جارٍ البحث...',
  'Street': 'الشارع',
  'Building number': 'رقم المبنى',
  'District': 'الحي',
  'City': 'المدينة',
  'Additional number': 'الرقم الإضافي',
  'Zip code': 'الرمز البريدي',
  'Unit number': 'رقم الوحدة',
  'Policy': 'الوثيقة',
  'IBAN': 'الآيبان',
  'Start date': 'تاريخ البدء',
  'The customer agrees to the terms and conditions': 'العميل يوافق على الشروط والأحكام',
  'Create policy': 'إنشاء الوثيقة',
  'Creating policy...': 'جارٍ إنشاء الوثيقة...',
  'Use 4 letters and 4 numbers, for example RRRD2929.': 'استخدم 4 أحرف و4 أرقام، مثل RRRD2929.',
  'Address not found. You can type the address by hand below.': 'لم يتم العثور على العنوان. يمكنك كتابته يدوياً بالأسفل.',
  'Lookup failed. Please try again.': 'فشل البحث. حاول مرة أخرى.',
  'This field is required.': 'هذا الحقل مطلوب.',
  'Use +9665 and 8 numbers, for example +966512345678.': 'استخدم +9665 ثم 8 أرقام، مثل +966512345678.',
  'IBAN must start with SA and have 24 characters.': 'يجب أن يبدأ الآيبان بـ SA ويتكون من 24 خانة.',
  'Start date must be tomorrow or later.': 'تاريخ البدء يجب أن يكون غداً أو بعده.',
  'The customer must agree to the terms.': 'يجب أن يوافق العميل على الشروط.',
  'Please fix the fields in red.': 'صحّح الحقول المظللة بالأحمر.',

  // payment result
  'Payment result': 'نتيجة الدفع',
  'Checking the payment...': 'جارٍ التحقق من الدفع...',
  'No policy id in the link.': 'لا يوجد رقم وثيقة في الرابط.',
  'We could not find this policy.': 'لم نجد هذه الوثيقة.',
  'Could not load the policy. Please try again.': 'تعذّر تحميل الوثيقة. حاول مرة أخرى.',
  '✅ Payment received. The policy is active.': '✅ تم استلام الدفع. الوثيقة فعّالة.',
  '⏳ The payment is not confirmed yet. Wait a few seconds and check again.': '⏳ لم يتم تأكيد الدفع بعد. انتظر قليلاً ثم تحقق مرة أخرى.',
  'The documents usually arrive in about 20 seconds. Press "Check again".': 'تصل المستندات عادةً خلال 20 ثانية تقريباً. اضغط "تحقق مرة أخرى".',
  'Check again': 'تحقق مرة أخرى',

  // policies list
  'Customer name or ID number': 'اسم العميل أو رقم الهوية',
  'All statuses': 'كل الحالات',
  'All agents': 'كل الوكلاء',
  'Search': 'بحث',
  'Could not load policies. Please try again.': 'تعذّر تحميل الوثائق. حاول مرة أخرى.',
  'No policies found.': 'لا توجد وثائق.',
  'Date': 'التاريخ',
  'ID number': 'رقم الهوية',
  'Agent': 'الوكيل',
  'Open': 'فتح',
  'Previous': 'السابق',
  'Next': 'التالي',
  'Page': 'صفحة',
  'of': 'من',

  // one policy
  '← All policies': '→ كل الوثائق',
  'You are not allowed to open this policy.': 'غير مسموح لك بفتح هذه الوثيقة.',
  'This policy does not exist.': 'هذه الوثيقة غير موجودة.',
  'Refresh from Yasmina': 'تحديث من ياسمينة',
  'Refreshing...': 'جارٍ التحديث...',
  'Yasmina id': 'رقم ياسمينة',
  'Created': 'تاريخ الإنشاء',
  'by': 'بواسطة',
  'No documents yet. They appear after payment (press Refresh).': 'لا توجد مستندات بعد. تظهر بعد الدفع (اضغط تحديث).',
  'Name': 'الاسم',
  'Name ar': 'الاسم بالعربي',
  'Birthdate': 'تاريخ الميلاد',
  'National id': 'رقم الهوية',
  'Property cost': 'قيمة العقار',
  'Contents cost': 'قيمة المحتويات',
  'Building age': 'عمر المبنى',
  'Apartment size': 'المساحة',
  'Street name': 'الشارع',
  'District name': 'الحي',
  'City name': 'المدينة',

  // supporting documents
  'Supporting documents': 'المستندات المرفقة',
  'Upload a copy of the customer ID or another document (PDF, JPG or PNG, up to 5 MB).': 'ارفع صورة هوية العميل أو أي مستند آخر (PDF أو JPG أو PNG، حتى 5 ميجابايت).',
  'Upload': 'رفع',
  'Uploading...': 'جارٍ الرفع...',
  'Please choose a file first.': 'اختر ملفاً أولاً.',
  'The file must be a PDF, JPG or PNG.': 'يجب أن يكون الملف PDF أو JPG أو PNG.',
  'The file must not be bigger than 5 MB.': 'يجب ألا يزيد حجم الملف عن 5 ميجابايت.',
  'Could not upload the file. Please try again.': 'تعذّر رفع الملف. حاول مرة أخرى.',
  'Could not download the file. Please try again.': 'تعذّر تحميل الملف. حاول مرة أخرى.',
  'File uploaded ✅': 'تم رفع الملف ✅',
  'No documents uploaded yet.': 'لا توجد مستندات مرفوعة بعد.',
  'Download': 'تحميل',

  // report
  'Agency report': 'تقرير المكتب',
  'Could not load the report. Please try again.': 'تعذّر تحميل التقرير. حاول مرة أخرى.',
  'Total paid (SAR)': 'مجموع المدفوع (ر.س)',
}

export const lang = ref(localStorage.getItem('lang') || 'en')

// Put dir="rtl" and lang="ar" on the <html> tag, so the whole page flips.
function applyToPage() {
  document.documentElement.lang = lang.value
  document.documentElement.dir = lang.value === 'ar' ? 'rtl' : 'ltr'
}
applyToPage()

export function toggleLang() {
  lang.value = lang.value === 'ar' ? 'en' : 'ar'
  localStorage.setItem('lang', lang.value)
  applyToPage()
}

export function t(text) {
  return lang.value === 'ar' ? ar[text] || text : text
}
