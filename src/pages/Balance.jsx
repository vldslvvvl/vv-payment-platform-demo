import { useCallback, useMemo, useState } from 'react'
import Table from '../components/ui/Table'
import PageHeader from '../components/ui/PageHeader'
import Modal from '../components/ui/Modal'
import { mockDeposits as initialDeposits, NETWORK_OPTIONS } from '../mocks/operations'
import { mockUsers } from '../mocks/users'
import DepositCreateModal from '../components/deposit/DepositCreateModal'
import ConfirmDepositModal from '../components/deposit/ConfirmDepositModal'
import activeIcon from '../assets/icons/active.svg'
import inactiveIcon from '../assets/icons/inactive.svg'
import actionIcon from '../assets/icons/action.svg'
import ActionPopover from '../components/ui/ActionPopover'

const usersById = Object.fromEntries(mockUsers.map((u) => [u.user_id, u]))

function copyToClipboard(text) {
  return navigator.clipboard.writeText(text)
}

function formatDateTime(isoString) {
  if (!isoString) return '—'
  const d = new Date(isoString)
  if (Number.isNaN(d.getTime())) return '—'
  const day = String(d.getDate()).padStart(2, '0')
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const year = d.getFullYear()
  const hours = String(d.getHours()).padStart(2, '0')
  const minutes = String(d.getMinutes()).padStart(2, '0')
  return `${day}.${month}.${year} ${hours}:${minutes}`
}

const STATUS_LABELS = {
  completed: 'Оплачено',
  payed: 'Оплачено',
  cancelled: 'Отменено',
  'in progress': 'Ожидание',
}

function UserCell({ userId }) {
  const user = usersById[userId]
  if (!user) return '—'
  const isActive = user.status_code === 'active'
  const statusIcon = isActive ? activeIcon : inactiveIcon
  const statusAlt = isActive ? 'Активен' : 'Неактивен'
  return (
    <span className="flex items-center gap-2">
      <img src={statusIcon} alt={statusAlt} className="w-3.5 h-auto shrink-0" />
      <span>{user.login}</span>
    </span>
  )
}

function getDepositActions(row, onConfirm) {
  if (row?.status !== 'in progress') return []
  return [
    {
      id: 'confirm',
      label: 'Подтвердить',
      variant: 'primary',
      onClick: () => onConfirm(row),
    },
    {
      id: 'cancel',
      label: 'Отменить',
      variant: 'danger',
      onClick: () => {
        console.log('Отменить депозит', row?.id)
      },
    },
  ]
}

const defaultNetwork = NETWORK_OPTIONS[0]

export default function Balance() {
  const [deposits, setDeposits] = useState(initialDeposits)
  const [createModalOpen, setCreateModalOpen] = useState(false)
  const [confirmModalDeposit, setConfirmModalDeposit] = useState(null)

  const handleCopyId = useCallback((id) => {
    copyToClipboard(id)
  }, [])
  const openCreateModal = useCallback(() => setCreateModalOpen(true), [])
  const closeCreateModal = useCallback(() => setCreateModalOpen(false), [])

  const handleCreateDeposit = useCallback((data) => {
    const network = { ...defaultNetwork, created_at: new Date().toISOString(), updated_at: new Date().toISOString() }
    setDeposits((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        trader_id: data.trader_id,
        merchant_id: data.merchant_id,
        value: data.value,
        wallet_address: '',
        transaction_hash: null,
        status: 'in progress',
        operation_type: 'deposit',
        created_at: new Date().toISOString(),
        network,
      },
    ])
  }, [])

  const openConfirmModal = useCallback((row) => setConfirmModalDeposit(row), [])
  const closeConfirmModal = useCallback(() => setConfirmModalDeposit(null), [])

  const handleConfirmDeposit = useCallback((transactionHash) => {
    if (!confirmModalDeposit) return
    setDeposits((prev) =>
      prev.map((d) =>
        d.id === confirmModalDeposit.id
          ? { ...d, transaction_hash: transactionHash, status: 'completed' }
          : d
      )
    )
  }, [confirmModalDeposit])

  const columns = useMemo(
    () => [
      {
        key: 'id',
        label: 'ID',
        render: (row) => (
          <button
            type="button"
            onClick={() => handleCopyId(row.id)}
            className="text-primary cursor-pointer hover:underline text-left"
          >
            {row.id}
          </button>
        ),
      },
      {
        key: 'trader',
        label: 'Пользователь',
        render: (row) => <UserCell userId={row.trader_id} />,
      },
      {
        key: 'created_at',
        label: 'Дата',
        render: (row) => formatDateTime(row.created_at),
      },
      {
        key: 'wallet_address',
        label: 'Адрес кошелька',
        render: (row) => {
          const address = row.wallet_address
          if (!address) return '—'
          return (
            <span className="flex items-center gap-2">
              <span className="break-all">{address}</span>
              <button
                type="button"
                onClick={() => copyToClipboard(address)}
                className="shrink-0 p-0.5 rounded hover:opacity-80 text-primary cursor-pointer"
                title="Копировать адрес"
                aria-label="Копировать адрес"
              >
                <svg width="14" height="17" viewBox="0 0 14 17" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-auto" aria-hidden>
                  <path d="M8.65381 16.6182H2.68506C1.30652 16.6182 0.185059 15.4967 0.185059 14.1182V5.64941C0.185059 4.27087 1.30652 3.14941 2.68506 3.14941H8.65381C10.0323 3.14941 11.1538 4.27087 11.1538 5.64941V14.1182C11.1538 15.4967 10.0323 16.6182 8.65381 16.6182ZM2.68506 4.39941C1.99585 4.39941 1.43506 4.96021 1.43506 5.64941V14.1182C1.43506 14.8074 1.99585 15.3682 2.68506 15.3682H8.65381C9.34302 15.3682 9.90381 14.8074 9.90381 14.1182V5.64941C9.90381 4.96021 9.34302 4.39941 8.65381 4.39941H2.68506ZM13.6538 12.5557V3.11816C13.6538 1.73962 12.5323 0.618164 11.1538 0.618164H4.21631C3.87109 0.618164 3.59131 0.897949 3.59131 1.24316C3.59131 1.58838 3.87109 1.86816 4.21631 1.86816H11.1538C11.843 1.86816 12.4038 2.42896 12.4038 3.11816V12.5557C12.4038 12.9009 12.6836 13.1807 13.0288 13.1807C13.374 13.1807 13.6538 12.9009 13.6538 12.5557Z" fill="currentColor" />
                </svg>
              </button>
            </span>
          )
        },
      },
      {
        key: 'network',
        label: 'Сеть',
        render: (row) => row.network?.value ?? row.network?.key ?? '—',
      },
      {
        key: 'value_usdt',
        label: 'USDT',
        render: (row) =>
          row.value != null ? Number(row.value).toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—',
      },
      {
        key: 'transaction_hash',
        label: 'Транзакция',
        render: (row) => (
          <span className="font-mono text-xs break-all">{row.transaction_hash ?? '—'}</span>
        ),
      },
      {
        key: 'status',
        label: 'Статус',
        render: (row) => {
          const status = row.status
          const label = STATUS_LABELS[status] ?? status ?? '—'
          if (status === 'completed' || status === 'payed')
            return <span className="text-primary whitespace-nowrap">{label}</span>
          if (status === 'cancelled') return <span className="text-danger whitespace-nowrap">{label}</span>
          if (status === 'in progress') return <span className="text-amber-400 whitespace-nowrap">{label}</span>
          return label
        },
      },
      {
        key: 'actions',
        label: '',
        render: (row) => {
          const actions = getDepositActions(row, openConfirmModal)
          if (actions.length === 0) return null
          return <ActionPopover actions={actions} triggerIcon={actionIcon} />
        },
      },
    ],
    [handleCopyId, openConfirmModal]
  )

  return (
    <div>
      <PageHeader title="Депозиты" iconKey="balance" onCreateClick={openCreateModal} createLabel="Создать заявку" />
      <Table columns={columns} data={deposits} limit={10} />
      <Modal open={createModalOpen} onClose={closeCreateModal} title="Создать заявку на депозит">
        <DepositCreateModal onClose={closeCreateModal} onSubmit={handleCreateDeposit} />
      </Modal>
      <Modal open={!!confirmModalDeposit} onClose={closeConfirmModal} title="Подтвердить депозит">
        {confirmModalDeposit && (
          <ConfirmDepositModal
            deposit={confirmModalDeposit}
            onClose={closeConfirmModal}
            onSubmit={handleConfirmDeposit}
          />
        )}
      </Modal>
    </div>
  )
}
