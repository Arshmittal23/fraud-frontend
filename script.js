async function predictFraud() {

    const response = await fetch(
        "https://fraud-backend-1-2maq.onrender.com/predict",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                type: document.getElementById("type").value,

                amount: parseFloat(
                    document.getElementById("amount").value
                ),

                oldbalanceOrg: parseFloat(
                    document.getElementById("oldbalanceOrg").value
                ),

                newbalanceOrig: parseFloat(
                    document.getElementById("newbalanceOrig").value
                ),

                oldbalanceDest: parseFloat(
                    document.getElementById("oldbalanceDest").value
                ),

                newbalanceDest: parseFloat(
                    document.getElementById("newbalanceDest").value
                )
            })
        }
    )

    const data = await response.json()

    if(data.prediction === 1){

        document.getElementById("result").innerHTML =
            "⚠ Fraud Transaction"

    } else {

        document.getElementById("result").innerHTML =
            "✅ Safe Transaction"
    }
}