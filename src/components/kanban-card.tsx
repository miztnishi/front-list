'use client'

import { QRCodeSVG } from 'qrcode.react'

export type KanbanData = {
  partNumber: string
  partName: string
  process: string
  shelf: string
  quantity: string
}

const PROCESS_STYLES: Record<string, { border: string; header: string }> = {
  切削: { border: 'border-blue-500', header: 'bg-blue-500 text-white' },
  検査: { border: 'border-green-500', header: 'bg-green-500 text-white' },
  出荷: { border: 'border-red-500', header: 'bg-red-500 text-white' },
  組立: { border: 'border-purple-500', header: 'bg-purple-500 text-white' },
  溶接: { border: 'border-orange-500', header: 'bg-orange-500 text-white' },
}

const DEFAULT_STYLE = { border: 'border-gray-400', header: 'bg-gray-500 text-white' }

export function KanbanCard({ data }: { data: KanbanData }) {
  const style = PROCESS_STYLES[data.process] ?? DEFAULT_STYLE
  const qrValue = JSON.stringify({
    品番: data.partNumber,
    品名: data.partName,
    工程: data.process,
    棚: data.shelf,
    数量: data.quantity,
  })

  return (
    <div
      id="kanban-card"
      className={`w-72 border-4 rounded-lg overflow-hidden shadow-xl ${style.border} bg-white`}
    >
      <div className={`px-4 py-3 text-center font-bold text-xl tracking-widest ${style.header}`}>
        {data.process || '工程'}
      </div>

      <table className="w-full text-sm border-collapse">
        <tbody>
          {[
            { label: '品番', value: data.partNumber, bold: true },
            { label: '品名', value: data.partName, bold: false },
            { label: '数量', value: data.quantity, large: true },
            { label: '棚', value: data.shelf, bold: false },
          ].map(({ label, value, bold, large }) => (
            <tr key={label} className="border-b border-gray-200">
              <td className="px-3 py-2 text-gray-500 font-semibold bg-gray-50 w-16 text-xs">
                {label}
              </td>
              <td
                className={`px-3 py-2 ${large ? 'text-3xl font-black' : bold ? 'text-lg font-bold' : 'text-base font-medium'}`}
              >
                {value || '―'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex justify-center py-4 bg-white">
        <QRCodeSVG
          value={qrValue || '{}'}
          size={112}
          level="M"
          includeMargin={false}
        />
      </div>
    </div>
  )
}
