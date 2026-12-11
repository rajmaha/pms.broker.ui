import * as React from "react";
import { getFormattedDates } from "./helpers";
import ActionRenderer from "./ActionRenderer";
import { toFloatAmount, toFloatPercent } from "app/utils";

const TableData = ({ column: c, data: d, ...props }) => {
  const { type, className, dateFormat, ...otherColumnProps } = c;
  const isAmountOrPercent = type === "amount" || type === "percent";

  if (type === "date") {
    const value = d[c.field]?.value ?? d[c.field];

    let { ad, bs } = getFormattedDates(value, dateFormat);
    return (
      <React.Fragment key={c.title}>
        {[bs, ad].map((date) => {
          if (date.startsWith("NaN")) {
            return (
              <td
                {...otherColumnProps}
                data-toggle="tooltip"
                {...(d.props && d.props)}
                key={date}
              >
                {""}
              </td>
            );
          }
          if (!date) {
            return (
              <td
                {...otherColumnProps}
                data-toggle="tooltip"
                {...(d.props && d.props)}
                key={date}
              >
                {date || undefined}
              </td>
            );
          }
          return (
            <td
              {...otherColumnProps}
              data-toggle="tooltip"
              {...(d.props && d.props)}
              key={date}
            >
              {date}
            </td>
          );
        })}
      </React.Fragment>
    );
  }
  if (type === "datetime") {
    const value = d[c.field]?.value ?? d[c.field];
    const { ad, bs } = getFormattedDates(value, dateFormat);

    return (
      <React.Fragment key={c.title}>
        {[bs, ad].map((date) => (
          <td
            {...otherColumnProps}
            data-toggle="tooltip"
            {...(d.props && d.props)}
            key={date}
          >
            {date} &nbsp;&nbsp; {new Date(value).toLocaleTimeString()}
          </td>
        ))}
      </React.Fragment>
    );
  }
  if (type === "render") return <Data column={c} data={d} {...props} />;

  return (
    <td
      {...otherColumnProps}
      className={`${isAmountOrPercent ? "text-right" : ""}  ${className ?? ""}`}
      data-toggle="tooltip"
      title={d[c.field]?.tooltip || c.tooltip || ""}
      {...(d.props && d.props)}
    >
      <Data column={c} data={d} {...props} key="hello" />
    </td>
  );
};

const Data = ({ column: c, data: d, rowIndex, authId, dataIndex: index }) => {
  switch (c.type) {
    case "index":
      return rowIndex + 1;
    case "amount":
      return toFloatAmount(d[c.field]) || "-";
    case "percent":
      return toFloatPercent(d[c.field]) || "-";
    case "action":
      if (d[c.field]) {
        return d[c.field]?.actions?.map((a) => {
          if (a.render === false) return null;
          return (
            <ActionRenderer
              action={{ ...a, onClick: () => a.onClick(d, index) }}
              key={a.icon}
              authId={authId}
              data={d}
            />
          );
        });
      } else
        return c.actions.map((a) => {
          if (a.render === false) return null;
          return (
            <ActionRenderer
              action={{ ...a, onClick: () => a.onClick(d, index) }}
              key={a.icon}
              authId={authId}
              data={d}
            />
          );
        });

    default:
      //if data row has render field then give it the first priority
      //if data row  has value field then give it next priority
      //if just a simple text then render

      return (
        (d[c.field]?.render && d[c.field]?.render(d)) ||
        (d[c.field]?.value ??
          (d[c.field] instanceof Function
            ? d[c.field]()
            : d[c.field]?.constructor.name === "Object"
            ? "-"
            : d[c.field]?.toString() ?? "-"))
      );
  }
};

// //if field ={render:()=>}
// function variantDataField(d,c,defaultValue){
//   return (d[c.field]?.render && d[c.field]?.render(d)) ||
//   (d[c.field]?.value ??
//     (d[c.field] instanceof Function ? d[c.field]() : d[c.field] ??defaultValue))
// }

export default TableData;
