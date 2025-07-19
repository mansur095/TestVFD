<template>
  <tr>
    <td>
      <input
        v-model="formData.labels"
        type="text"
        class="form-control"
        :class="{ error: errors.labels }"
        placeholder="Значение"
        maxlength="50"
        @blur="handleBlur"
      />
      <div v-if="errors.labels" class="error-message">{{ errors.labels }}</div>
    </td>
    <td>
      <select
        v-model="formData.recordType"
        class="form-control"
        @change="handleBlur"
      >
        <option value="Локальная">Локальная</option>
        <option value="LDAP">LDAP</option>
      </select>
    </td>
    <td :colspan="formData.recordType === 'LDAP' ? 2 : 1">
      <input
        v-model="formData.login"
        type="text"
        class="form-control"
        :class="{ error: errors.login }"
        placeholder="Значение"
        maxlength="100"
        @blur="handleBlur"
      />
      <div v-if="errors.login" class="error-message">{{ errors.login }}</div>
    </td>
    <td v-if="formData.recordType === 'Локальная'">
      <div class="password-field">
        <input
          v-model="formData.password"
          :type="showPassword ? 'text' : 'password'"
          class="form-control"
          :class="{ error: errors.password }"
          placeholder="Значение"
          maxlength="100"
          @blur="handleBlur"
        />
        <button
          type="button"
          class="password-toggle"
          @click="showPassword = !showPassword"
        >
          {{ showPassword ? '👁️' : '👁️‍🗨️' }}
        </button>
      </div>
      <div v-if="errors.password" class="error-message">{{ errors.password }}</div>
    </td>
    <td>
      <button
        type="button"
        class="delete-button"
        @click="$emit('delete', account.id)"
      >
        🗑️
      </button>
    </td>
  </tr>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch } from 'vue'
import { useAccountsStore } from '../stores/accounts'
import type { Account, AccountFormData } from '../types'

interface Props {
  account: Account
}

const props = defineProps<Props>()
const emit = defineEmits<{
  delete: [id: string]
}>()

const store = useAccountsStore()

const showPassword = ref(false)

// Преобразование меток обратно в строку для отображения
const labelsToString = (labels: { text: string }[]): string => {
  return labels.map(label => label.text).join('; ')
}

// Форма данных для редактирования
const formData = reactive<AccountFormData>({
  labels: labelsToString(props.account.labels),
  recordType: props.account.recordType,
  login: props.account.login,
  password: props.account.password || ''
})

// Получение ошибок валидации
const errors = computed(() => store.getAccountErrors(props.account.id))

// Обработка потери фокуса - валидация и сохранение
const handleBlur = () => {
  store.updateAccount(props.account.id, formData)
}

// Сброс пароля при переключении на LDAP
watch(() => formData.recordType, (newType) => {
  if (newType === 'LDAP') {
    formData.password = ''
  }
})
</script> 