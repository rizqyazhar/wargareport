import { useEffect, useState } from "react";
import { FormContext } from "./FormContext";

export default function FormContextProvider(props) {
  const { children } = props;

  const initialState = {
    slug: "",
    srcProofImg: [],
    variantTag: "",
    srcIconTag: "",
    altIconTag: "",
    textTag: "",
    reportCode: "",
    reportTitle: "",
    descriptionReport: "",
    address: "",
    relevantOfficer: "",
    problemCategory: "",
    reportDate: "",
    numberOfProof: 0,
    numberOfUpVote: 0,
    anonymouslyPosted: false,
    reporterName: "",
    reporterEmail: "",
    reporterContact: "",
    alertChannel: { sms: false, email: false },
  };

  const [formReport, setFormReport] = useState(() => {
    const data = window.sessionStorage.getItem("report-step-form");

    return data ? JSON.parse(data) : initialState;
  });

  useEffect(() => {
    window.sessionStorage.setItem(
      "report-step-form",
      JSON.stringify(formReport),
    );
  }, [formReport]);

  return (
    <FormContext.Provider value={{ formReport, setFormReport }}>
      {children}
    </FormContext.Provider>
  );
}
