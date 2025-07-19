export type RecordType = 'Локальная' | 'LDAP'

export interface Label {
  text: string
}

export interface Account {
  id: string
  labels: Label[]
  recordType: RecordType
  login: string
  password: string | null
}

export interface AccountFormData {
  labels: string
  recordType: RecordType
  login: string
  password: string
}

export interface ValidationErrors {
  labels?: string
  login?: string
  password?: string
} 