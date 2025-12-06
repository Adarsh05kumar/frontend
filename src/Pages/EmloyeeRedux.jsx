import React from 'react'
import { useSelector } from 'react-redux'

const EmloyeeRedux = () => {
  // const data = useSelector((state) => state.ApidataFetch.Api || []);
  // const dummdata = useSelector((state) => state.employeesdata.list || []);



  // // Form data must always be array
  // const formDataArray = Array.isArray(dummdata) ? dummdata : [dummdata];

  // const allmergedata = data.map((apiItem) => {
  //   const formItem = formDataArray.find((f) => f.id === apiItem.id);

  //   return { ...apiItem, ...formItem };
  // });

  // console.log("Merged Data:", allmergedata);
  const apiData = useSelector((state) => state.ApidataFetch.Api || []);
  const formData = useSelector((state) => state.employeesdata.list || []);
  const data = [...apiData, ...formData]; // Final merged data
  console.log("api ", apiData)
  console.log("API Data:", data);
  console.log("Form Data:", formData);
  return (
    <div>
      <h1>Merged Data Shown in Console</h1>
    </div>
  )
}

export default EmloyeeRedux;
