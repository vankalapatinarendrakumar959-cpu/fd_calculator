document.addEventListener("DOMContentLoaded", function () {
    const investmentInput = document.getElementById("investment");
    const interestRateInput = document.getElementById("interest-rate");
    const timePeriodInput = document.getElementById("time-period");

    function updatedInvestmentValue(value) {
        document.getElementById("investment-value").innerText =
            "₹" + Number(value).toLocaleString("en-IN");
    }

    function updatedInterestValue(value) {
        document.getElementById("interest-rate-value").innerText =
            Number(value).toFixed(1) + "%";
    }

    function updatedTimePeriodValue(value) {
        document.getElementById("time-period-value").innerText = value;
    }

    investmentInput.addEventListener("input", function () {
        updatedInvestmentValue(this.value);
    });

    interestRateInput.addEventListener("input", function () {
        updatedInterestValue(this.value);
    });

    timePeriodInput.addEventListener("input", function () {
        updatedTimePeriodValue(this.value);
    });

    function calculator() {
        const p = Number(investmentInput.value);
        const r = Number(interestRateInput.value);
        const t = Number(timePeriodInput.value);
        const n = 4;

        // Formula for compound interest with quarterly compounding
        const total = p * Math.pow(1 + (r / 100) / n, n * t);
        const interest = total - p;

        document.getElementById("invested-amount").innerText =
            "₹" + p.toLocaleString("en-IN");
        document.getElementById("estimated-return").innerText =
            "₹" + Math.round(interest).toLocaleString("en-IN");
        document.getElementById("total-amount").innerText =
            "₹" + Math.round(total).toLocaleString("en-IN");
    }

    document.getElementById("calculate-button").addEventListener("click", calculator);

    // Show the calculation when the page is opened
    calculator();
});
