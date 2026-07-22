import { useMemo } from "react";

import {
    useReactTable,
    getCoreRowModel,
    getSortedRowModel,
    flexRender,

} from "@tanstack/react-table";

function StockTable({ stocks }) {
    const [sorting, setSorting] = useState([]);

    const columns = useMemo(
        () => [
            {
                accessorKey: "symbol",
                header: "Symbol",
            },
            {
                accessorKey: "price",
                header: "Price",
                cell: ({ getValue }) => `₹ ${getValue()}`,
            },
            {
                accessorKey: "changePercent",
                header: "Change %",
                cell: ({ getValue }) => {
                    const value = getValue();

                    return (
                        <span
                            style={{
                                color: value >= 0 ? "green" : "red",
                                fontWeight: "bold",
                            }}
                        >
                            {value}%
                        </span>
                    );
                },
            },
        ],
        []
    );

    const table = useReactTable({
        data: stocks,
        columns,
        state:{
            sorting,
        },
        onSortingChange: setSorting,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
    });

    return (
        <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%" }}>
            <thead>
                {table.getHeaderGroups().map((headerGroup) => (
                    <tr key={headerGroup.id}>
                        {headerGroup.headers.map((header) => (
                            <th key={header.id}
                            onClick={header.column.getToggleSortingHandler()}
                            style={{
                                cursor: "pointer",
                            }} >
                                {flexRender(
                                    header.column.columnDef.header,
                                    header.getContext()
                                )}
                            </th>
                        ))}
                    </tr>
                ))}
            </thead>

            <tbody>
                {table.getRowModel().rows.map((row) => (
                    <tr key={row.id}>
                        {row.getVisibleCells().map((cell) => (
                            <td key={cell.id}>
                                {flexRender(
                                    cell.column.columnDef.cell,
                                    cell.getContext()
                                )}
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export default StockTable;