<template>
  <div class="container">
    <!-- Заголовок и кнопка добавления -->
    <div class="header">
      <h1 class="title">Учетные записи</h1>
      <button class="add-button" @click="store.addAccount()">
        <span>+</span>
        Добавить
      </button>
    </div>

    <!-- Подсказка -->
    <div class="hint">
      <span class="hint-icon">?</span>
      <span>Для указания нескольких меток для одной пары логин/пароль используйте разделитель ;</span>
    </div>

    <!-- Таблица учетных записей -->
    <table class="accounts-table" v-if="store.accounts.length > 0">
      <thead>
        <tr>
          <th>Метки</th>
          <th>Тип записи</th>
          <th>Логин</th>
          <th>Пароль</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <AccountRow
          v-for="account in store.accounts"
          :key="account.id"
          :account="account"
          @delete="store.deleteAccount"
        />
      </tbody>
    </table>

    <!-- Сообщение при отсутствии записей -->
    <div v-else class="empty-state">
      <p>Нет учетных записей. Нажмите "Добавить" для создания первой записи.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAccountsStore } from './stores/accounts'
import AccountRow from './components/AccountRow.vue'

const store = useAccountsStore()
</script>

<style scoped>
.empty-state {
  text-align: center;
  padding: 40px;
  color: #6c757d;
  font-style: italic;
}
</style> 