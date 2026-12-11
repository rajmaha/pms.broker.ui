import React from "react";
import { useDispatch } from "react-redux";

import { CONSTANT } from "common/static";
const useFetchApi = ({ api, params = {}, init = { contents: [] } }) => {
  const [filterFormData, setFilterFormData] = React.useState({});

  const [pageSize, setPageSize] = React.useState(CONSTANT.DEFAULT_PAGE_SIZE);
  const [pageNumber, setPageNumber] = React.useState(1);

  const [data, setData] = React.useState(init);

  const dispatch = useDispatch();

  const getData = React.useCallback(() => {
    if (api)
      dispatch(
        api({ ...filterFormData, pageSize, pageNumber, ...params })
      ).then((res) => setData(res));
    else throw new Error("You need to pass api on useFetchApi hook");
  }, [dispatch, api, filterFormData, pageSize, pageNumber, params]);

  React.useEffect(() => {
    getData();
  }, [getData]);

  const changePage = React.useCallback((n) => setPageNumber(n), []);
  const changePageSize = React.useCallback((n) => setPageSize(n), []);
  const changeFilterData = React.useCallback(
    (data) => setFilterFormData(data),
    []
  );
  return { data, changePage, changePageSize, changeFilterData, getData };
};

export default useFetchApi;
