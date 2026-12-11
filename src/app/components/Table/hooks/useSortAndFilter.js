import * as React from "react";

const sortByField = (data, { field, direction = ASC, type }) => {
  return data?.sort((a, b) => {
    const upperCaseDirection = direction.toUpperCase();
    if (type === "date") {
      if (upperCaseDirection === ASC)
        return new Date(a[field]) - new Date(b[field]);
      else return new Date(b[field]) - new Date(a[field]);
    }
    const isNumber = (n) => !isNaN(+n);
    const isString = (s) => typeof s === "string";
    const { fa, fb } = (() => {
      if (isNumber(a[field])) {
        return { fa: +a[field], fb: +b[field] };
      }
      if (isString(b[field])) {
        return {
          fa: a[field]?.trim().toLowerCase(),
          fb: b[field]?.trim().toLowerCase(),
        };
      } else return { fa: a[field], fb: b[field] };
    })();

    if (fa < fb) {
      return upperCaseDirection === ASC ? -1 : 1;
    }
    if (fa > fb) {
      return upperCaseDirection === ASC ? 1 : -1;
    }
    return 0;
  });
};

const ASC = "ASC";
const DESC = "DESC";

function getDefaultSortConfig(columns) {
  const defaultSortColumn = columns?.find((e) => e.sort); // {direction,type,field}
  if (!!defaultSortColumn) {
    const { direction = ASC, type } = defaultSortColumn.sort;
    const { field } = defaultSortColumn;
    return { direction, type, field };
  } else {
    return {};
  }
}
const useSortAndFilter = (columns, data) => {
  const [processedData, setProcessedData] = React.useState(data);

  const sortedData = React.useRef(data);
  // const filteredData = React.useRef();

  React.useEffect(() => {
    sortedData.current = data;
    setProcessedData(data);
  }, [data]);

  const defaultSortConfig = getDefaultSortConfig(columns);
  const [sortConfig, setSortConfig] = React.useState(defaultSortConfig); //{direction,type,field}

  const filterBy = React.useCallback((key) => {
    if (!key) setProcessedData(sortedData.current);

    const filtered = sortedData.current?.filter((d) => {
      if (d.type === "action") return false;
      const allValues = Object.values(d).join(" ");
      const regex = new RegExp(key, "gi");
      return regex.test(allValues);
    });
    // filteredData.current = filtered;
    setProcessedData(filtered);
  }, []);

  /**
   *
   * @param {String} field -accepst the field by which the overall data needs to be sorted
   * @param {String} direction (optional) - accepts ASC for ascending else assumes descending
   * @param {String} type- Type of the data on the column.
   */
  const sort = React.useCallback(
    ({ field, type, direction = null }) => {
      const upperCaseDirection = (() => {
        if (direction) {
          if (typeof direction === "string") {
            const inUpperCase = direction.toUpperCase();
            if (inUpperCase === ASC || inUpperCase === DESC) {
              return inUpperCase;
            } else {
              console.warn("Expected direction as 'ASC' or 'DESC'");
            }
          } else {
            console.warn("Expected Direction as String");
          }
        }
        if (sortConfig.direction === ASC) {
          return DESC;
        } else return ASC;
      })();
      const sorted = (processedData) => {
        if (!!sortConfig) {
          return sortByField(processedData, {
            field,
            direction: upperCaseDirection,
            type: type ?? sortConfig.type,
          });
        } else return processedData;
      };

      sortedData.current = sorted(processedData);
      setProcessedData(sorted);
      setSortConfig({ direction: upperCaseDirection, type, field });
    },
    [sortConfig, processedData]
  );

  return { processedData, filterBy, sort, sortConfig };
};

export default useSortAndFilter;
