import React, { useMemo } from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
    
    ModuleRegistry.registerModules([ AllCommunityModule ]);

const DataGrid = ({ rowData }) => {
  const columnDefs = useMemo(() => [
    { headerName: "ID", field: "id", sortable: true, filter: true, width: 90 },
    { headerName: "Name", valueGetter: params => `${params.data.firstName} ${params.data.lastName}`, sortable: true },
    { headerName: "Email", field: "email", filter: true },
    { headerName: "Department", field: "department", sortable: true, filter: true },
    { headerName: "Position", field: "position", sortable: true },
    { headerName: "Salary ($)", field: "salary", sortable: true, filter: "agNumberColumnFilter" },
    { headerName: "Hire Date", field: "hireDate", sortable: true },
    { headerName: "Age", field: "age", width: 100, filter: "agNumberColumnFilter" },
    { headerName: "Location", field: "location" },
    { headerName: "Performance", field: "performanceRating", sortable: true },
    { headerName: "Projects", field: "projectsCompleted" },
    {
      headerName: "Active",
      field: "isActive",
      cellRenderer: (params) => params.value ? "Yes" : "No"
    },
    {
      headerName: "Skills",
      field: "skills",
      cellRenderer: (params) => params.value.join(", "),
    },
    { headerName: "Manager", field: "manager" }
  ], []);

  const defaultColDef = useMemo(() => ({
    resizable: true,
    sortable: true,
    filter: true,
    floatingFilter: true,
  }), []);

  return (
    <div className="ag-theme-alpine h-full w-full">
      <AgGridReact
        rowData={rowData}
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        pagination
        paginationPageSize={10}
        animateRows
        getRowHeight={() => 45}
        rowClass="transition-colors duration-200"
      />
    </div>
  );
};

export default DataGrid;
