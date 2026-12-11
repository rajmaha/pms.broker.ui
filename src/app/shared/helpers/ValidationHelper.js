import { objectIsEmpty, ucFirst } from "../helpers/GeneralHelpers";
import { firstLetterCapital } from "./GeneralHelpers";

//TODO - recursion
const findErrorMessage = (data, validationRule) => {
  let error = {};
  Object.entries(validationRule).forEach(([key, rule]) => {
    const isValueObject = rule.constructor.name === "Object";
    if (isValueObject) {
      let subError = [];
      data[key].forEach((eachData, index) => {
        let error = {};
        Object.entries(rule).forEach(([subKey, subRule]) => {
          for (let i = 0; i < subRule.length; i++) {
            let validateError = validation(
              subKey,
              eachData[subKey],
              subRule[i],
              eachData
            );
            if (validateError) {
              error[subKey] = validateError.toString();
              break;
            }
          }
        });
        subError.push(error);
      });

      error[key] = subError;
    } else {
      for (let i = 0; i < rule.length; i++) {
        let validateError = validation(key, data[key], rule[i], data);
        if (validateError) {
          error[key] = validateError.toString();
          break;
        }
      }
    }
  });
  return error;
};
export const validate = (data, validationRule) => {
  return new Promise(function (resolve, reject) {
    let error = findErrorMessage(data, validationRule);

    if (objectIsEmpty(error)) {
      resolve({ message: "Success" });
    } else {
      reject(error);
    }
  });
};

function readable(word) {
  var wordRe = /($[a-z])|[A-Z][^A-Z]+/g;
  return word.match(wordRe).join(" ");
}
function validation(name, value, rule, data) {
  let r = rule.split(":");
  switch (r[0]) {
    case "required": {
      return value || value === "0"
        ? null
        : [readable(firstLetterCapital(name)) + " field is required."];
    }
    case "required_if": {
      let item = r[1];
      let p = r[1].split(",");
      if (p[1]) {
        return data[p[0]] === p[1] && !value && value !== "0"
          ? [
              readable(firstLetterCapital(name)) +
                " field is required if " +
                firstLetterCapital(p[0]) +
                " is present.",
            ]
          : null;
      } else
        return (data[item] || data[item] === "0") && !value && value !== "0"
          ? [
              readable(firstLetterCapital(name)) +
                " field is required if " +
                firstLetterCapital(item) +
                "",
            ]
          : null;
    }
    case "email": {
      let re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
      return re.test(value)
        ? null
        : [readable(firstLetterCapital(name)) + " is not a valid email."];
    }
    case "numeric": {
      return !/\D/.test(value)
        ? null
        : [readable(firstLetterCapital(name)) + " field must be number."];
    }

    case "array": {
      return Array.isArray(value)
        ? null
        : [readable(firstLetterCapital(name)) + " field must be array."];
    }
    case "length": {
      if (typeof value === "string" || typeof value === "number") {
        return value.length !== +r[1]
          ? [
              readable(firstLetterCapital(name)) +
                " must be of " +
                r[1] +
                " character.",
            ]
          : null;
      } else if (Array.isArray(value)) {
        return value.length !== +r[1]
          ? [
              readable(firstLetterCapital(name)) +
                " must contain minimum of " +
                r[1] +
                " item.",
            ]
          : null;
      }
      return null;
    }
    case "min": {
      if (typeof value === "string") {
        return value.length < r[1]
          ? [
              readable(firstLetterCapital(name)) +
                " must be minimum of " +
                r[1] +
                " character.",
            ]
          : null;
      } else if (typeof value === "number") {
        return value < r[1]
          ? [ucFirst(name) + " must be greater than or equals " + r[1] + " ."]
          : null;
      } else if (Array.isArray(value)) {
        return value.length < r[1]
          ? [
              readable(firstLetterCapital(name)) +
                " must contain minimum of " +
                r[1] +
                " item.",
            ]
          : null;
      }
      return null;
    }
    case "greater_than": {
      if (value > data[r[1]]) return null;
      else
        return [
          readable(firstLetterCapital(name)) +
            " must be greater than " +
            r[1] +
            " .",
        ];
    }
    case "max": {
      if (typeof value === "string") {
        return value.length > r[1]
          ? [
              readable(firstLetterCapital(name)) +
                " must be maxiimum of " +
                r[1] +
                " character.",
            ]
          : null;
      } else if (typeof value === "number") {
        return value > r[1]
          ? [
              readable(firstLetterCapital(name)) +
                " must be less than or equals " +
                r[1] +
                " .",
            ]
          : null;
      } else if (Array.isArray(value)) {
        return value.length > r[1]
          ? [
              readable(firstLetterCapital(name)) +
                " must contain maximum of " +
                r[1] +
                " item.",
            ]
          : null;
      }
      return null;
    }
    case "in": {
      let lists = r[1].split(",");
      if (lists.includes(value)) {
        return null;
      } else {
        return [readable(firstLetterCapital(name)) + " is invalid."];
      }
    }
    case "mac": {
      let re = /^([a-fA-F0-9]{2}:[a-fA-F0-9]{2}:[a-fA-F0-9]{2}:[a-fA-F0-9]{2}:[a-fA-F0-9]{2}:[a-fA-F0-9]{2})$/;
      return re.test(value)
        ? null
        : [
            readable(firstLetterCapital(name)) +
              " is not valid. Must be hexadecimal number of format XX:XX:XX:XX:XX:XX",
          ];
    }
    case "isNotEmpty": {
      return value.length > 0
        ? null
        : [readable(firstLetterCapital(name)) + " is required."];
    }
    case "unique": {
      let index = data[r[1]].indexOf(value);
      return index < 0
        ? null
        : [readable(firstLetterCapital(name)) + " already esists."];
    }
    case "url": {
      let re = /((([A-Za-z]{3,9}:(?:\/\/)?)(?:[-;:&=+$,\w]+@)?[A-Za-z0-9.-]+|(?:www\.|[-;:&=+$,\w]+@)[A-Za-z0-9.-]+)((?:\/[+~%/.\w\-_]*)?\??(?:[-+=&;%@.\w_]*)#?(?:[.!/\\\w]*))?)/;
      if (value) {
        return re.test(value)
          ? null
          : [readable(firstLetterCapital(name)) + " is not a valid Url."];
      }
      return null;
    }
    case "image_dimensions": {
      let dmsn = r[1].split("=");
      dmsn[0] = dmsn[0].trim().toLowerCase();
      switch (dmsn[0]) {
        case "fixed": {
          let vals = dmsn[1].split(",");
          return parseInt(vals[0]) === parseInt(vals[2]) &&
            parseInt(vals[1]) === parseInt(vals[3])
            ? null
            : [
                "Image height, width must be " +
                  vals[0] +
                  ", " +
                  vals[1] +
                  " .",
              ];
        }
        case "min": {
          let vals = dmsn[1].split(",");
          return parseInt(vals[0]) <= parseInt(vals[2]) &&
            parseInt(vals[1]) <= parseInt(vals[3])
            ? null
            : [
                "Image height, width must be mimimum of " +
                  vals[0] +
                  ", " +
                  vals[1] +
                  " .",
              ];
        }
        case "max": {
          let vals = dmsn[1].split(",");
          return parseInt(vals[0]) >= parseInt(vals[2]) &&
            parseInt(vals[1]) >= parseInt(vals[3])
            ? null
            : [
                "Image height, width must be maximum of " +
                  vals[0] +
                  ", " +
                  vals[1] +
                  " .",
              ];
        }
        default:
          throw new Error("Check image_dimensions");
      }
    }
    default:
      return null;
  }
}

export function reactHookFormValidation(rule, name, value, data) {
  let r = rule.split(":");
  switch (r[0]) {
    case "maxLength": {
      return {
        maxLength: {
          value: r[1],
          message: `Must be of maximum ${r[1]} characters`,
        },
      };
    }
    case "minLength": {
      return {
        minLength: {
          value: r[1],
          message: `Must be at least ${r[1]} characters`,
        },
      };
    }
    case "length": {
      return {
        maxLength: { value: r[1], message: `Must be of ${r[1]} characters` },
        minLength: { value: r[1], message: `Must be of ${r[1]} characters` },
      };
    }
    case "email": {
      let re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
      return re.test(value)
        ? null
        : [readable(firstLetterCapital(name)) + " is not a valid email."];
    }
    case "min": {
      if (typeof value === "string") {
        return value.length < r[1]
          ? [
              readable(firstLetterCapital(name)) +
                " must be minimum of " +
                r[1] +
                " character.",
            ]
          : null;
      } else if (typeof value === "number") {
        return value < r[1]
          ? [ucFirst(name) + " must be greater than or equals " + r[1] + " ."]
          : null;
      } else if (Array.isArray(value)) {
        return value.length < r[1]
          ? [
              readable(firstLetterCapital(name)) +
                " must contain minimum of " +
                r[1] +
                " item.",
            ]
          : null;
      }
      return null;
    }

    case "max": {
      if (typeof value === "string") {
        return value.length > r[1]
          ? [
              readable(firstLetterCapital(name)) +
                " must be maxiimum of " +
                r[1] +
                " character.",
            ]
          : null;
      } else if (typeof value === "number") {
        return value > r[1]
          ? [
              readable(firstLetterCapital(name)) +
                " must be less than or equals " +
                r[1] +
                " .",
            ]
          : null;
      } else if (Array.isArray(value)) {
        return value.length > r[1]
          ? [
              readable(firstLetterCapital(name)) +
                " must contain maximum of " +
                r[1] +
                " item.",
            ]
          : null;
      }
      return null;
    }
    case "in": {
      let lists = r[1].split(",");
      if (lists.includes(value)) {
        return null;
      } else {
        return [readable(firstLetterCapital(name)) + " is invalid."];
      }
    }
    case "mac": {
      let re = /^([a-fA-F0-9]{2}:[a-fA-F0-9]{2}:[a-fA-F0-9]{2}:[a-fA-F0-9]{2}:[a-fA-F0-9]{2}:[a-fA-F0-9]{2})$/;
      return re.test(value)
        ? null
        : [
            readable(firstLetterCapital(name)) +
              " is not valid. Must be hexadecimal number of format XX:XX:XX:XX:XX:XX",
          ];
    }
    case "isNotEmpty": {
      return value.length > 0
        ? null
        : [readable(firstLetterCapital(name)) + " is required."];
    }
    case "unique": {
      let index = data[r[1]].indexOf(value);
      return index < 0
        ? null
        : [readable(firstLetterCapital(name)) + " already esists."];
    }
    case "url": {
      let re = /((([A-Za-z]{3,9}:(?:\/\/)?)(?:[-;:&=+$,\w]+@)?[A-Za-z0-9.-]+|(?:www\.|[-;:&=+$,\w]+@)[A-Za-z0-9.-]+)((?:\/[+~%/.\w\-_]*)?\??(?:[-+=&;%@.\w_]*)#?(?:[.!/\\\w]*))?)/;
      if (value) {
        return re.test(value)
          ? null
          : [readable(firstLetterCapital(name)) + " is not a valid Url."];
      }
      return null;
    }
    case "image_dimensions": {
      let dmsn = r[1].split("=");
      dmsn[0] = dmsn[0].trim().toLowerCase();
      switch (dmsn[0]) {
        case "fixed": {
          let vals = dmsn[1].split(",");
          return parseInt(vals[0]) === parseInt(vals[2]) &&
            parseInt(vals[1]) === parseInt(vals[3])
            ? null
            : [
                "Image height, width must be " +
                  vals[0] +
                  ", " +
                  vals[1] +
                  " .",
              ];
        }
        case "min": {
          let vals = dmsn[1].split(",");
          return parseInt(vals[0]) <= parseInt(vals[2]) &&
            parseInt(vals[1]) <= parseInt(vals[3])
            ? null
            : [
                "Image height, width must be mimimum of " +
                  vals[0] +
                  ", " +
                  vals[1] +
                  " .",
              ];
        }
        case "max": {
          let vals = dmsn[1].split(",");
          return parseInt(vals[0]) >= parseInt(vals[2]) &&
            parseInt(vals[1]) >= parseInt(vals[3])
            ? null
            : [
                "Image height, width must be maximum of " +
                  vals[0] +
                  ", " +
                  vals[1] +
                  " .",
              ];
        }
        default:
          throw new Error("Check image_dimensions");
      }
    }
    default:
      return null;
  }
}
/**
 * Documentation
 *
 * image_dimensions===>
 * image_dimensions:fixed=required_height,required_width,height,width
 * image_dimensions:max=required_height,required_width,height,width
 * image_dimensions:min=required_height,required_width,height,width
 *
 */
