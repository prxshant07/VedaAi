'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

import {
  MoreVertical,
} from 'lucide-react'

interface AssignmentCardV2Props {
  id?: string
  title: string
  subject?: string
  questions?: number
  duration?: string
  difficulty?: string
  status?: 'active' | 'draft' | 'completed'
  progress?: number
  createdAt?: string
  dueDate?: string

  onDelete?: (id: string) => void
  onRename?: (id: string, newTitle: string) => Promise<void> | void
}

export function AssignmentCardV2({
  id,
  title,
  createdAt = '20-06-2025',
  dueDate = '21-06-2025',
  onDelete,
  onRename,
}: AssignmentCardV2Props) {
  const [isEditing, setIsEditing] = useState(false)
  const [draftTitle, setDraftTitle] = useState(title)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    setDraftTitle(title)
  }, [title])

  const handleSave = async () => {
    const trimmed = draftTitle.trim()
    setIsEditing(false)

    if (!trimmed || trimmed === title || trimmed.length < 3 || !id || !onRename) {
      setDraftTitle(title)
      return
    }

    setSaving(true)
    try {
      await onRename(id, trimmed)
    } catch {
      setDraftTitle(title)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div
      className="
        group
        relative
        h-[132px]
        rounded-[24px]
        bg-[#F8F8F8]
        px-[20px]
        py-[20px]
        transition-all
        duration-200
        hover:bg-white
      "
    >

      {/* Top */}
      <div className="flex items-start justify-between">

        {/* Title / Inline Edit */}
        {isEditing ? (
          <input
            type="text"
            value={draftTitle}
            autoFocus
            disabled={saving}
            onClick={(e) => e.stopPropagation()}
            onChange={(e) => setDraftTitle(e.target.value)}
            onBlur={handleSave}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSave()
              if (e.key === 'Escape') {
                setDraftTitle(title)
                setIsEditing(false)
              }
            }}
            className="
              w-full
              max-w-[260px]
              rounded-lg
              border
              border-zinc-300
              bg-white
              px-2
              py-1
              text-[18px]
              font-[700]
              leading-[110%]
              tracking-[-0.04em]
              text-[#1F1F1F]
              outline-none
              focus:border-[#0B1736]
            "
          />
        ) : (
          <h3
            onDoubleClick={() => {
              if (id && onRename) setIsEditing(true)
            }}
            title={onRename ? 'Double-click or use menu to rename' : undefined}
            className="
              max-w-[260px]
              truncate
              text-[20px]
              font-[700]
              leading-[110%]
              tracking-[-0.06em]
              text-[#1F1F1F]
            "
          >
            {title}
          </h3>
        )}

        {/* Menu Trigger */}
        <button
          type="button"
          className="
            flex
            h-[28px]
            w-[28px]
            items-center
            justify-center
            rounded-full
            transition-colors
            hover:bg-[#EFEFEF]
          "
        >

          <MoreVertical
            size={18}
            strokeWidth={2.2}
            className="text-[#9A9A9A]"
          />
        </button>
      </div>

      {/* Bottom */}
      <div
        className="
          absolute
          bottom-[18px]
          left-[20px]
          right-[20px]
          flex
          items-center
          justify-between
        "
      >

        {/* Assigned */}
        <div className="flex items-center gap-[4px]">

          <span
            className="
              text-[14px]
              font-[700]
              tracking-[-0.03em]
              text-[#1F1F1F]
            "
          >
            Assigned on :
          </span>

          <span
            className="
              text-[14px]
              font-[500]
              tracking-[-0.03em]
              text-[#7A7A7A]
            "
          >
            {createdAt &&
            !isNaN(
              new Date(
                createdAt
              ).getTime()
            )
              ? new Date(
                  createdAt
                ).toLocaleDateString(
                  'en-GB'
                )
              : '--'}
          </span>
        </div>

        {/* Due */}
        <div className="flex items-center gap-[4px]">

          <span
            className="
              text-[14px]
              font-[700]
              tracking-[-0.03em]
              text-[#1F1F1F]
            "
          >
            Due :
          </span>

          <span
            className="
              text-[14px]
              font-[500]
              tracking-[-0.03em]
              text-[#7A7A7A]
            "
          >
            {dueDate &&
            !isNaN(
              new Date(
                dueDate
              ).getTime()
            )
              ? new Date(
                  dueDate
                ).toLocaleDateString(
                  'en-GB'
                )
              : '--'}
          </span>
        </div>
      </div>

      {/* Hover Menu */}
      <div
        className="
          absolute
          right-[48px]
          top-[44px]
          hidden
          w-[155px]
          flex-col
          rounded-[16px]
          bg-white
          p-[8px]
          shadow-[0_18px_40px_rgba(0,0,0,0.12)]
          group-hover:flex
          hover:flex
          z-50
        "
      >

        {/* View */}
        <Link
          href={
            id
              ? `/assessments/${id}`
              : '#'
          }
          className="
            flex
            h-[38px]
            items-center
            rounded-[10px]
            px-[12px]
            text-[14px]
            font-[500]
            text-[#1F1F1F]
            transition-colors
            hover:bg-[#F5F5F5]
          "
        >
          View Assignment
        </Link>

        {/* Rename */}
        {onRename && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setIsEditing(true)
            }}
            className="
              flex
              h-[38px]
              w-full
              items-center
              rounded-[10px]
              px-[12px]
              text-left
              text-[14px]
              font-[500]
              text-[#1F1F1F]
              transition-colors
              hover:bg-[#F5F5F5]
            "
          >
            Rename
          </button>
        )}

        {/* Delete */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()

            if (id && onDelete) {
              onDelete(id)
            }
          }}
          className="
            flex
            h-[38px]
            w-full
            items-center
            rounded-[10px]
            px-[12px]
            text-left
            text-[14px]
            font-[500]
            text-[#E5484D]
            transition-colors
            hover:bg-[#FFF1F1]
          "
        >
          Delete
        </button>
      </div>
    </div>
  )
}