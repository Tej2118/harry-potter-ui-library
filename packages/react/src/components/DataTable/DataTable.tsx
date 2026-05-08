import React from 'react';
import type { ThemeVariant } from '../../types/theme';

export interface DataTableProps<T = Record<string, unknown>> {
  variant?: ThemeVariant;
  data: T[];
  columns: Array<{ key: keyof T; label: string }>;
}

export const DataTable = <T extends Record<string, unknown>>({ variant = 'hogwarts', data, columns }: DataTableProps<T>) => {
  return (
    <table className="wizard-data-table" data-wizard-theme={variant}>
      <thead>
        <tr>
          {columns.map((column) => (
            <th key={String(column.key)}>{column.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {columns.map((column) => (
              <td key={String(column.key)}>{String(row[column.key] ?? '')}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};
