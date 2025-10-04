
import * as React from "react"
import { cn } from "@/lib/utils"

interface Column<T> {
  key: string
  title: string
  render?: (value: any, record: T) => React.ReactNode
}

interface DataTableProps<T> {
  columns: Column<T>[]
  data: T[]
  loading?: boolean
  onEdit?: (record: T) => void
  onDelete?: (record: T) => void
  onDeactivate?: (record: T) => void
}

export function DataTable<T extends { id: string }>({
  columns,
  data,
  loading = false,
  onEdit,
  onDelete,
  onDeactivate
}: DataTableProps<T>) {
  if (loading) {
    return (
      <div className="animate-pulse space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-12 bg-muted rounded"></div>
        ))}
      </div>
    )
  }

  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-muted/50 border-b border-border">
              {columns.map((column) => (
                <th 
                  key={column.key}
                  className="text-right p-4 text-sm font-medium text-muted-foreground"
                >
                  {column.title}
                </th>
              ))}
              <th className="text-right p-4 text-sm font-medium text-muted-foreground">
                عملیات
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((record) => (
              <tr key={record.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                {columns.map((column) => (
                  <td key={column.key} className="p-4 text-sm">
                    {column.render 
                      ? column.render(record[column.key as keyof T], record)
                      : String(record[column.key as keyof T] || "")
                    }
                  </td>
                ))}
                <td className="p-4">
                  <div className="flex items-center gap-2 justify-end">
                    {onEdit && (
                      <button
                        onClick={() => onEdit(record)}
                        className="text-blue-600 hover:text-blue-800 text-sm"
                      >
                        ویرایش
                      </button>
                    )}
                    {onDeactivate && (
                      <button
                        onClick={() => onDeactivate(record)}
                        className="text-yellow-600 hover:text-yellow-800 text-sm"
                      >
                        غیرفعال
                      </button>
                    )}
                    {onDelete && (
                      <button
                        onClick={() => onDelete(record)}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        حذف
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {data.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            هیچ داده‌ای یافت نشد
          </div>
        )}
      </div>
    </div>
  )
}