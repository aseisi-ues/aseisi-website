import { useState } from 'react';

export default function Table({ columns, data, loading, actions }) {
    const [sortCol, setSortCol] = useState(null);
    const [sortDir, setSortDir] = useState('asc');

    const handleSort = (key) => {
        if (sortCol === key) {
            setSortDir(d => d === 'asc' ? 'desc' : 'asc');
        } else {
            setSortCol(key);
            setSortDir('asc');
        }
    };

    const sorted = sortCol
        ? [...data].sort((a, b) => {
            const av = a[sortCol] ?? '';
            const bv = b[sortCol] ?? '';
            const cmp = String(av).localeCompare(String(bv), undefined, { numeric: true });
            return sortDir === 'asc' ? cmp : -cmp;
        })
        : data;

    return (
        <div className="table-wrapper">
            <table className="data-table">
                <thead>
                    <tr>
                        {columns.map((col) => (
                            <th
                                key={col.key}
                                onClick={() => col.sortable !== false && handleSort(col.key)}
                                className={col.sortable !== false ? 'sortable' : ''}
                            >
                                {col.label}
                                {col.sortable !== false && (
                                    <i className={`fa fa-sort${sortCol === col.key ? (sortDir === 'asc' ? '-up' : '-down') : ''} ms-1`} />
                                )}
                            </th>
                        ))}
                        {actions && <th>Acciones</th>}
                    </tr>
                </thead>
                <tbody>
                    {loading ? (
                        <tr><td colSpan={columns.length + (actions ? 1 : 0)} className="text-center py-4">
                            <i className="fa fa-spinner fa-spin" /> Cargando...
                        </td></tr>
                    ) : sorted.length === 0 ? (
                        <tr><td colSpan={columns.length + (actions ? 1 : 0)} className="text-center py-4 text-muted">
                            No hay datos
                        </td></tr>
                    ) : sorted.map((row, i) => (
                        <tr key={row.id || i}>
                            {columns.map((col) => (
                                <td key={col.key}>
                                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                                </td>
                            ))}
                            {actions && <td className="actions-cell">{actions(row)}</td>}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
