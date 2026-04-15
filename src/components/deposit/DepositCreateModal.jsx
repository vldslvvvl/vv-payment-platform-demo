import { useState } from 'react'
import Dropdown from '../ui/Dropdown'
import Input from '../ui/Input'
import { mockUsers } from '../../mocks/users'

const tradersAndMerchants = mockUsers.filter((u) => u.role === 'trader' || u.role === 'merchant')
const userOptions = tradersAndMerchants.map((u) => ({
  value: u.user_id,
  label: `${u.login} (${u.role})`,
}))

/**
 * @param {{ onClose: () => void, onSubmit: (data: { trader_id: string, merchant_id: string, value: number }) => void }} props
 */
export default function DepositCreateModal({ onClose, onSubmit }) {
  const [userId, setUserId] = useState('')
  const [amount, setAmount] = useState('')

  const amountNum = parseFloat(amount)
  const isValid = userId && Number.isFinite(amountNum) && amountNum > 0

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!isValid) return
    onSubmit({ trader_id: userId, merchant_id: userId, value: amountNum })
    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">Пользователь</label>
        <Dropdown
          options={userOptions}
          value={userId}
          onChange={setUserId}
          placeholder="Выберите пользователя"
          aria-label="Пользователь"
        />
      </div>
      <Input
        label="Сумма USDT"
        type="number"
        step="0.01"
        min="0"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="0.00"
        aria-label="Сумма USDT"
      />
      <div className="flex justify-end gap-2 pt-2">
        <button
          type="button"
          onClick={onClose}
          className="px-3 py-2 rounded border border-gray-600 text-gray-300 text-sm hover:bg-gray-700"
        >
          Отмена
        </button>
        <button
          type="submit"
          disabled={!isValid}
          className="px-3 py-2 rounded bg-primary text-black text-sm font-medium hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Создать
        </button>
      </div>
    </form>
  )
}
