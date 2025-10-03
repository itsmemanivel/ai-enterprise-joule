/**
 * This custom logic deducts the redemption amount from the customer's total reward points and adds it to their total redeemed points when a redemption is created.
 * @After(event = { "CREATE" }, entity = "ai_enterpriseSrv.Redemptions")
 * @param {(Object|Object[])} results - For the After phase only: the results of the event processing
 * @param {cds.Request} request - User information, tenant-specific CDS model, headers and query parameters
 */
module.exports = async function(results, request) {
  const { Customers } = cds.entities;

  // Ensure results is an array for consistent processing
  const redemptions = Array.isArray(results) ? results : [results];

  for (const redemption of redemptions) {
    if (!redemption || !redemption.customer_ID || !redemption.redeemedAmount) continue;

    // Retrieve the customer associated with the redemption
    const customer = await SELECT.one.from(Customers).where({ ID: redemption.customer_ID });

    if (!customer) continue;

    // Calculate new total reward points and total redeemed reward points
    const newTotalRewardPoints = (customer.totalRewardPoints || 0) - redemption.redeemedAmount;
    const newTotalRedeemedRewardPoints = (customer.totalRedeemedRewardPoints || 0) + redemption.redeemedAmount;

    // Update the customer's total reward points and total redeemed reward points
    await UPDATE(Customers)
      .set({
        totalRewardPoints: newTotalRewardPoints,
        totalRedeemedRewardPoints: newTotalRedeemedRewardPoints
      })
      .where({ ID: redemption.customer_ID });
  }
}
