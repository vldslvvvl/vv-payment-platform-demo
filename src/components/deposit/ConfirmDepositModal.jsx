import { useState } from 'react'
import Input from '../ui/Input'

/**
 * @param {{ deposit: { id: string }, onClose: () => void, onSubmit: (transactionHash: string) => void }} props
 */
export default function ConfirmDepositModal({ deposit, onClose, onSubmit }) {
  const [hash, setHash] = useState('')
  const trimmed = hash.trim()
  const isValid = trimmed.length > 0

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!isValid) return
    onSubmit(trimmed)
    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <p className="text-sm text-gray-400">Депозит: {deposit?.id}</p>
      <Input
        label="Хэш транзакции"
        type="text"
        value={hash}
        onChange={(e) => setHash(e.target.value)}
        placeholder="Введите хэш транзакции"
        className="font-mono"
        aria-label="Хэш транзакции"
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
          Подтвердить
        </button>
      </div>
    </form>
  )
}
