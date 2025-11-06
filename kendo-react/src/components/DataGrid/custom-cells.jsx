import * as React from 'react';
import { GridColumnMenuSort, GridColumnMenuFilter, GridColumnMenuGroup } from '@progress/kendo-react-grid';
import { ProgressBar } from '@progress/kendo-react-progressbars';
import { Rating } from '@progress/kendo-react-inputs';

export const ColumnMenu = (props) => (
  <div>
    <GridColumnMenuSort {...props} />
    <GridColumnMenuFilter {...props} />
    <GridColumnMenuGroup {...props} />
  </div>
);

export const BudgetCell = (props) => {
  const { dataItem } = props;
  if (dataItem?.target !== undefined) {
    const formattedBudget = `$${dataItem.target.toFixed(2)}`;
    return <td {...props.tdProps}>{formattedBudget}</td>;
  }
  return <td {...props.tdProps}>—</td>;
};

export const PersonCell = (props) => {
  const { dataItem } = props;
  if (!dataItem) return <td {...props.tdProps}></td>;

  const imageDataUrl = dataItem.image?.replace(/url\('(.*)'\)/, '$1');

  return (
    <td {...props.tdProps}>
      {imageDataUrl && <img src={imageDataUrl} alt="Contact" className="contact-img" />}
      <span className="person-name">{dataItem.full_name}</span>
    </td>
  );
};

export const ProgressCell = (props) => {
  const { dataItem } = props;
  if (props.rowType === 'groupHeader') return null;

  const progress = dataItem.target || 0;

  return (
    <td {...props.tdProps}>
      <ProgressBar
        style={{ width: '150px', height: '8px', marginRight: '20px' }}
        value={progress}
        labelVisible={false}
      />
      {progress}%
    </td>
  );
};

export const RatingCell = (props) => {
  if (props.rowType === 'groupHeader') return null;
  const value = props.dataItem[props.field] ?? 0;
  return (
    <td {...props.tdProps}>
      <Rating value={value} readonly />
    </td>
  );
};

export const CountryCell = (props) => {
  const { dataItem } = props;
  if (!dataItem?.flag) return <td {...props.tdProps}></td>;

  return (
    <td {...props.tdProps}>
      <img
        src={dataItem.flag}
        width="22"
        height="11"
        alt="Flag"
        style={{ marginLeft: '12px', verticalAlign: 'middle' }}
      />
    </td>
  );
};
