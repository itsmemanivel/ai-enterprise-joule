/**
 * This custom logic validates the purchase value before creating or updating a purchase to ensure it meets business rules.
 * @Before(event = { "CREATE","UPDATE" }, entity = "ai_enterpriseSrv.Purchases")
 * @param {cds.Request} request - User information, tenant-specific CDS model, headers and query parameters
 */
module.exports = async function(request) {
    const { Purchases } = cds.entities;

    // Extract the purchase data from the request
    const { purchaseValue, customer_ID, selectedProduct_ID } = request.data;

    // Ensure purchaseValue is defined and greater than zero
    if (purchaseValue === undefined || purchaseValue <= 0) {
        return request.error(400, 'Purchase value must be greater than zero.');
    }

    // Additional business rule: Check if the customer and product exist
    if (customer_ID && selectedProduct_ID) {
        const customerExists = await SELECT.one.from('ai_enterpriseSrv.Customers').where({ ID: customer_ID });
        const productExists = await SELECT.one.from('ai_enterpriseSrv.Products').where({ ID: selectedProduct_ID });

        if (!customerExists) {
            return request.error(400, 'Customer does not exist.');
        }

        if (!productExists) {
            return request.error(400, 'Product does not exist.');
        }
    } else {
        return request.error(400, 'Customer and Product must be specified.');
    }

    // Additional business rule: Ensure purchaseValue does not exceed a certain limit, e.g., 10000
    const maxPurchaseValue = 10000;
    if (purchaseValue > maxPurchaseValue) {
        return request.error(400, `Purchase value cannot exceed ${maxPurchaseValue}.`);
    }
};
