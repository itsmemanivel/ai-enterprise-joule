sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"aienterprise/purchases/test/integration/pages/PurchasesList",
	"aienterprise/purchases/test/integration/pages/PurchasesObjectPage"
], function (JourneyRunner, PurchasesList, PurchasesObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('aienterprise/purchases') + '/test/flpSandbox.html#aienterprisepurchases-tile',
        pages: {
			onThePurchasesList: PurchasesList,
			onThePurchasesObjectPage: PurchasesObjectPage
        },
        async: true
    });

    return runner;
});

