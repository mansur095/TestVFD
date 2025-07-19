import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Account, Label } from '../types'

export const useAccountsStore = defineStore('accounts', () => {
  const accounts = ref<Account[]>([])
  const errors = ref<Record<string, { labels?: string; login?: string; password?: string }>>({})

  // Загрузка данных из localStorage при инициализации
  const loadAccounts = () => {
    const saved = localStorage.getItem('accounts')
    if (saved) {
      accounts.value = JSON.parse(saved)
    }
  }

  // Сохранение в localStorage
  const saveToStorage = () => {
    localStorage.setItem('accounts', JSON.stringify(accounts.value))
  }

  // Преобразование строки меток в массив объектов
  const parseLabels = (labelsString: string): Label[] => {
    if (!labelsString.trim()) return []
    return labelsString
      .split(';')
      .map(label => label.trim())
      .filter(label => label.length > 0)
      .map(label => ({ text: label }))
  }

  // Валидация учетной записи
  const validateAccount = (account: Account, labelsString: string): { labels?: string; login?: string; password?: string } => {
    const errors: { labels?: string; login?: string; password?: string } = {}

    // Валидация меток
    if (labelsString.length > 50) {
      errors.labels = 'Метки не могут быть длиннее 50 символов'
    }

    if (!account.login.trim()) {
      errors.login = 'Логин обязателен для заполнения'
    } else if (account.login.length > 100) {
      errors.login = 'Логин не может быть длиннее 100 символов'
    }

    if (account.recordType === 'Локальная') {
      if (!account.password) {
        errors.password = 'Пароль обязателен для локальных записей'
      } else if (account.password.length > 100) {
        errors.password = 'Пароль не может быть длиннее 100 символов'
      }
    }

    return errors
  }

  // Добавление новой учетной записи
  const addAccount = () => {
    const newAccount: Account = {
      id: Date.now().toString(),
      labels: [],
      recordType: 'Локальная',
      login: '',
      password: ''
    }
    accounts.value.push(newAccount)
    saveToStorage()
  }

  // Обновление учетной записи
  const updateAccount = (id: string, formData: {
    labels: string
    recordType: 'Локальная' | 'LDAP'
    login: string
    password: string
  }) => {
    const accountIndex = accounts.value.findIndex(acc => acc.id === id)
    if (accountIndex === -1) return

    const account: Account = {
      id,
      labels: parseLabels(formData.labels),
      recordType: formData.recordType,
      login: formData.login,
      password: formData.recordType === 'LDAP' ? null : formData.password
    }

    // Валидация
    const validationErrors = validateAccount(account, formData.labels)
    errors.value[id] = validationErrors

    // Если нет ошибок, обновляем запись
    if (Object.keys(validationErrors).length === 0) {
      accounts.value[accountIndex] = account
      saveToStorage()
    }
  }

  // Удаление учетной записи
  const deleteAccount = (id: string) => {
    accounts.value = accounts.value.filter(acc => acc.id !== id)
    delete errors.value[id]
    saveToStorage()
  }

  // Получение ошибок для конкретной записи
  const getAccountErrors = (id: string): { labels?: string; login?: string; password?: string } => {
    return errors.value[id] || {}
  }

  // Очистка ошибок для записи
  const clearAccountErrors = (id: string) => {
    delete errors.value[id]
  }

  // Загружаем данные при создании store
  loadAccounts()

  return {
    accounts: computed(() => accounts.value),
    addAccount,
    updateAccount,
    deleteAccount,
    getAccountErrors,
    clearAccountErrors
  }
}) 