import * as React from "react";

function ArrayOfCheckedUniqueId(allCheckedObj) {
  return Object.entries(allCheckedObj)
    .filter((e) => e[1])
    .map((e) => e[0]);
}
const setIsCheckedFromProps = function (selectedRows) {
  return (
    selectedRows?.reduce((obj, r) => {
      return { ...obj, [r]: true };
    }, {}) ?? {}
  );
};

const useIsCheckedState = (selectedRows, onSelect) => {
  const [isChecked, setIsChecked] = React.useState(
    setIsCheckedFromProps(selectedRows)
  );
  React.useEffect(() => {
    setIsChecked(setIsCheckedFromProps(selectedRows));
  }, [selectedRows]);

  const onCheckOne = (id, rowData) => {
    const bool = !isChecked[id];
    const _temp = { ...isChecked, [id]: !isChecked[id] };
    setIsChecked({ ..._temp });
    onSelect(
      ArrayOfCheckedUniqueId({ ..._temp }),
      { id, isSelected: bool },
      { isSelected: bool, data: rowData }
    );
  };

  const onCheckAll = (evt, allData, uniqueId) => {
    const { checked } = evt.currentTarget;
    let _temp = {};
    let _temp1 = [];
    allData.forEach((e, i) => {
      _temp[e[uniqueId] ?? i] = checked;
      _temp1.push({ id: e[uniqueId] ?? i, isSelected: checked });
    });
    setIsChecked({ ...isChecked, ..._temp });
    onSelect(ArrayOfCheckedUniqueId({ ...isChecked, ..._temp }), _temp1, {
      isSelected: checked,
      data: allData,
    });
  };
  return {
    isChecked,
    onCheckOne,
    onCheckAll,
  };
};

export default useIsCheckedState;
