import React, { useState } from "react";
import calculatorIcon from "../assets/images/icon-calculator.svg";
import emptyIllustration from "../assets/images/illustration-empty.svg";

const pounds = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
});

// This function is plain JavaScript. React only displays what it returns.
function calculateMortgage(amount, years, annualRate, type) {
  const months = years * 12;
  const monthlyRate = annualRate / 100 / 12;
  let monthly;

  if (type === "interest-only") {
    monthly = amount * monthlyRate;
  } else if (monthlyRate === 0) {
    monthly = amount / months;
  } else {
    // This version of the fixed-payment formula also works for very low rates.
    const paymentFactor = -Math.expm1(-months * Math.log1p(monthlyRate));
    monthly = amount * (monthlyRate / paymentFactor);
  }

  return { monthly, total: monthly * months, principal: amount, type };
}

export default function App() {
  // State is React's memory. Updating it redraws the parts that use it.
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const amountText = data.get("amount").trim();
    const yearsText = data.get("years").trim();
    const rateText = data.get("rate").trim();
    const type = data.get("mortgageType");
    const amount = Number(amountText.replaceAll(",", ""));
    const years = Number(yearsText);
    const rate = Number(rateText);
    const nextErrors = {};

    if (!amountText) nextErrors.amount = "This field is required";
    else if (
      !/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(amountText) ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      nextErrors.amount = "Enter an amount greater than £0";
    }

    if (!yearsText) nextErrors.years = "This field is required";
    else if (!/^\d+$/.test(yearsText) || !Number.isSafeInteger(years * 12) || years <= 0) {
      nextErrors.years = "Enter a positive whole number of years";
    }

    if (!rateText) nextErrors.rate = "This field is required";
    else if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(rateText) || !Number.isFinite(rate)) {
      nextErrors.rate = "Enter an interest rate of 0 or higher";
    }

    if (!type) nextErrors.mortgageType = "Select a mortgage type";
    setErrors(nextErrors);

    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      if (firstError === "mortgageType") form.querySelector("#repayment").focus();
      else form.elements[firstError].focus();
      setResult(null);
      return;
    }

    const mortgage = calculateMortgage(amount, years, rate, type);
    if (!Number.isFinite(mortgage.total)) {
      setErrors({ rate: "Try a smaller amount, rate, or term" });
      form.elements.rate.focus();
      setResult(null);
      return;
    }

    setResult(mortgage);
  }

  function handleReset() {
    setErrors({});
    setResult(null);
  }

  return (
    <main className="calculator">
      <form className="form" onSubmit={handleSubmit} onReset={handleReset} noValidate>
        <header className="form-header">
          <h1>Mortgage Calculator</h1>
          <button className="clear-button" type="reset">Clear All</button>
        </header>

        <div className="field">
          <label htmlFor="amount">Mortgage Amount</label>
          <div className={errors.amount ? "input-box invalid" : "input-box"}>
            <span className="unit" aria-hidden="true">£</span>
            <input id="amount" name="amount" inputMode="decimal" required
              aria-invalid={Boolean(errors.amount)}
              aria-describedby={errors.amount ? "amount-error" : undefined} />
          </div>
          {errors.amount && <p className="error" id="amount-error">{errors.amount}</p>}
        </div>

        <div className="form-row">
          <div className="field">
            <label htmlFor="years">Mortgage Term</label>
            <div className={errors.years ? "input-box invalid" : "input-box"}>
              <input id="years" name="years" inputMode="numeric" required
                aria-invalid={Boolean(errors.years)}
                aria-describedby={errors.years ? "years-error" : undefined} />
              <span className="unit" aria-hidden="true">years</span>
            </div>
            {errors.years && <p className="error" id="years-error">{errors.years}</p>}
          </div>

          <div className="field">
            <label htmlFor="rate">Interest Rate</label>
            <div className={errors.rate ? "input-box invalid" : "input-box"}>
              <input id="rate" name="rate" inputMode="decimal" required
                aria-invalid={Boolean(errors.rate)}
                aria-describedby={errors.rate ? "rate-error" : undefined} />
              <span className="unit" aria-hidden="true">%</span>
            </div>
            {errors.rate && <p className="error" id="rate-error">{errors.rate}</p>}
          </div>
        </div>

        <fieldset className="field">
          <legend>Mortgage Type</legend>
          <label className="choice">
            <input id="repayment" name="mortgageType" type="radio" value="repayment" required
              aria-invalid={Boolean(errors.mortgageType)}
              aria-describedby={errors.mortgageType ? "type-error" : undefined} />
            Repayment
          </label>
          <label className="choice">
            <input name="mortgageType" type="radio" value="interest-only"
              aria-invalid={Boolean(errors.mortgageType)}
              aria-describedby={errors.mortgageType ? "type-error" : undefined} />
            Interest Only
          </label>
          {errors.mortgageType && <p className="error" id="type-error">{errors.mortgageType}</p>}
        </fieldset>

        <button className="calculate-button" type="submit">
          <img src={calculatorIcon} alt="" width="24" height="24" />
          Calculate Repayments
        </button>
      </form>

      {/* Show the empty panel until the user submits a valid form. */}
      <section className={result ? "results" : "results empty-results"}
        aria-label="Mortgage results" aria-live="polite">
        {result ? (
          <>
            <h2>Your results</h2>
            <p>Your results are shown below based on the information you provided.
              To adjust the results, edit the form and click “calculate repayments” again.</p>
            <div className="result-card">
              <p>Your monthly repayments</p>
              <p className="monthly-payment">{pounds.format(result.monthly)}</p>
              <p>{result.type === "interest-only" ? "Total interest over the term" : "Total you'll repay over the term"}</p>
              <p className="total-payment">{pounds.format(result.total)}</p>
              {result.type === "interest-only" &&
                <p className="principal-note">The original loan of {pounds.format(result.principal)} is still due at the end.</p>}
            </div>
          </>
        ) : (
          <>
            <img src={emptyIllustration} alt="" width="192" height="192" />
            <h2>Results shown here</h2>
            <p>Complete the form and click “calculate repayments” to see what your monthly repayments would be.</p>
          </>
        )}
      </section>
    </main>
  );
}
