/**
 * This custom logic calculates reward points for each purchase as one tenth of the purchase value and updates the total purchase value and total reward points of the related customer.
 * @After(event = { "CREATE" }, entity = "ai_enterpriseSrv.Purchases")
 * @param {(Object|Object[])} results - For the After phase only: the results of the event processing
 * @param {cds.Request} request - User information, tenant-specific CDS model, headers and query parameters
 */
module.exports = async function(results, request) {
    const { Customers } = cds.entities;

    // Ensure results is an array for consistent processing
    if (!Array.isArray(results)) {
        results = [results];
    }

    for (const purchase of results) {
        if (!purchase || !purchase.purchaseValue || !purchase.customer_ID) continue;

        // Calculate reward points as one tenth of the purchase value
        const rewardPoints = Math.floor(purchase.purchaseValue / 10);

        // Update the purchase with calculated reward points
        purchase.rewardPoints = rewardPoints;

        // Update the related customer's total purchase value and total reward points
        const customerUpdate = await SELECT.one.from(Customers).where({ ID: purchase.customer_ID });
        if (customerUpdate) {
            customerUpdate.totalPurchaseValue = (customerUpdate.totalPurchaseValue || 0) + purchase.purchaseValue;
            customerUpdate.totalRewardPoints = (customerUpdate.totalRewardPoints || 0) + rewardPoints;

            await UPDATE(Customers).set({
                totalPurchaseValue: customerUpdate.totalPurchaseValue,
                totalRewardPoints: customerUpdate.totalRewardPoints
            }).where({ ID: purchase.customer_ID });
        }
    }
};
