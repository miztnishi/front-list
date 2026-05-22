'use client'

import { useState, useEffect } from 'react'
import { Printer } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { KanbanCard, type KanbanData } from './kanban-card'

const DEFAULT_DATA: KanbanData = {
  partNumber: 'A-102',
  partName: 'シャフト',
  process: '切削',
  shelf: 'B-12',
  quantity: '20',
}

const PROCESSES = ['切削', '検査', '出荷', '組立', '溶接', '塗装', '梱包']

export function KanbanForm() {
  const [data, setData] = useState<KanbanData>(DEFAULT_DATA)

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'auto'
    return () => { document.body.style.overflow = prev }
  }, [])

  const update = (key: keyof KanbanData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setData(prev => ({ ...prev, [key]: e.target.value }))

  return (
    <>
      <div className="min-h-screen bg-gray-100 py-8 px-4">
        <div className="max-w-3xl mx-auto flex flex-col lg:flex-row gap-8">

          {/* Form panel */}
          <div className="bg-white rounded-2xl shadow-md p-6 flex-1">
            <h1 className="text-xl font-bold text-gray-800 mb-6">カンバンカード作成</h1>

            <div className="space-y-4">
              <Field label="品番">
                <Input
                  value={data.partNumber}
                  onChange={update('partNumber')}
                  placeholder="例: A-102"
                />
              </Field>

              <Field label="品名">
                <Input
                  value={data.partName}
                  onChange={update('partName')}
                  placeholder="例: シャフト"
                />
              </Field>

              <Field label="工程">
                <select
                  value={data.process}
                  onChange={update('process')}
                  className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus:ring-2 focus:ring-ring/50"
                >
                  <option value="">選択してください</option>
                  {PROCESSES.map(p => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </Field>

              <Field label="棚番号">
                <Input
                  value={data.shelf}
                  onChange={update('shelf')}
                  placeholder="例: B-12"
                />
              </Field>

              <Field label="数量">
                <Input
                  value={data.quantity}
                  onChange={update('quantity')}
                  placeholder="例: 20"
                  type="number"
                  min="0"
                />
              </Field>
            </div>

            <Button
              size="lg"
              className="mt-8 w-full gap-2 text-base h-12"
              onClick={() => window.print()}
            >
              <Printer className="size-5" />
              印刷
            </Button>
          </div>

          {/* Preview panel */}
          <div className="flex flex-col items-center gap-3">
            <p className="text-xs text-gray-400 font-medium tracking-wider uppercase">Preview</p>
            <KanbanCard data={data} />
          </div>
        </div>
      </div>

      <style>{`
        @media print {
          body * { visibility: hidden !important; }
          #kanban-card, #kanban-card * { visibility: visible !important; }
          #kanban-card {
            position: fixed !important;
            top: 15mm;
            left: 50%;
            transform: translateX(-50%);
            box-shadow: none !important;
          }
        }
      `}</style>
    </>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">
        {label}
      </label>
      {children}
    </div>
  )
}
