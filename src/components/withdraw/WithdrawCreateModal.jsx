import { useState } from 'react'
import Dropdown from '../ui/Dropdown'
import Input from '../ui/Input'
import { mockUsers } from '../../mocks/users'
import { NETWORK_OPTIONS } from '../../mocks/operations'

const tradersAndMerchants = mockUsers.filter((u) => u.role === 'trader' || u.role === 'merchant')
const userOptions = tradersAndMerchants.map((u) => ({
  value: u.user_id,
  label: `${u.login} (${u.role})`,
}))

const networkDropdownOptions = NETWORK_OPTIONS.map((n) => ({
  value: n.id,
  label: n.value,
}))

/**
 * @param {{ onClose: () => void, onSubmit: (data: { trader_id: string, merchant_id: string, value: number, wallet_address: string, networkId: string }) => void }} props
 */
export default function WithdrawCreateModal({ onClose, onSubmit }) {
  const [userId, setUserId] = useState('')
  const [amount, setAmount] = useState('')
  const [address, setAddress] = useState('')
  const [networkId, setNetworkId] = useState('')

  const amountNum = parseFloat(amount)
  const trimmedAddress = address.trim()
  const isValid =
    userId &&
    Number.isFinite(amountNum) &&
    amountNum > 0 &&
    trimmedAddress.length > 0 &&
    networkId

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!isValid) return
    onSubmit({
      trader_id: userId,
      merchant_id: userId,
      value: amountNum,
      wallet_address: trimmedAddress,
      networkId,
    })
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
        label="Сумма"
        type="number"
        step="0.01"
        min="0"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="0.00"
        aria-label="Сумма"
      />
      <Input
        label="Адрес"
        type="text"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        placeholder="Адрес кошелька"
        className="font-mono"
        aria-label="Адрес кошелька"
      />
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">Сеть</label>
        <Dropdown
          options={networkDropdownOptions}
          value={networkId}
          onChange={setNetworkId}
          placeholder="Выберите сеть"
          aria-label="Сеть"
        />
      </div>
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
