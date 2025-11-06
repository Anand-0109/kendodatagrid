import React, { useRef } from 'react';
import { Grid, GridColumn as Column, GridToolbar, GridSearchBox } from '@progress/kendo-react-grid';
import { GridPDFExport } from '@progress/kendo-react-pdf';
import { ExcelExport } from '@progress/kendo-react-excel-export';
import { Button, ButtonGroup } from '@progress/kendo-react-buttons';
import { employees } from '../../employees';
import { BudgetCell, ColumnMenu, PersonCell, ProgressCell, RatingCell, CountryCell } from './custom-cells';
import './style.css';
import gridConfig from './gridConfig.json'
const cellComponents = { BudgetCell, PersonCell, ProgressCell, RatingCell, CountryCell };

const DataGridDynamic = () => {
  const pdfExportRef = useRef(null);
  const excelExportRef = useRef(null);

  const exportExcel = () => excelExportRef.current.save();
  const exportPDF = () => pdfExportRef.current.save();

  const renderColumn = (col) => {
    if (col.children) {
      return (
        <Column key={col.title} title={col.title} groupable={col.groupable} sortable={col.sortable}>
          {col.children.map(renderColumn)}
        </Column>
      );
    }
    const Cell = cellComponents[col.cell];
    return (
      <Column
        key={col.field}
        field={col.field}
        title={col.title}
        width={col.width}
        columnMenu={ColumnMenu}
        filterable={col.filterable}
        groupable={col.groupable}
        {...(Cell && { cell: Cell })}
      />
    );
  };

  const gridElement = (
    <Grid
      style={{ height: gridConfig.height }}
      dataItemKey={gridConfig.dataItemKey}
      data={employees}
      autoProcessData={gridConfig.autoProcessData}
      sortable={gridConfig.sortable}
      groupable={gridConfig.groupable}
      pageable={gridConfig.pageable}
      selectable={gridConfig.selectable}
      defaultGroup={gridConfig.defaultGroup}
      defaultTake={gridConfig.defaultTake}
      defaultSkip={gridConfig.defaultSkip}
    >
      <GridToolbar>
        <GridSearchBox style={{ width: gridConfig.toolbar.searchBox.width }} />
        <ButtonGroup>
          {gridConfig.toolbar.buttons.map((btn) => (
            <Button key={btn.text} onClick={btn.action === 'exportExcel' ? exportExcel : exportPDF}>
              {btn.text}
            </Button>
          ))}
        </ButtonGroup>
      </GridToolbar>

      {gridConfig.columns.map(renderColumn)}
    </Grid>
  );

  return (
    <>
      <ExcelExport data={employees} ref={excelExportRef}>
        {gridElement}
      </ExcelExport>
      <GridPDFExport margin="1cm" ref={pdfExportRef}>
        {gridElement}
      </GridPDFExport>
    </>
  );
};

export default DataGridDynamic;
