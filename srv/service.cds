using { Ai_enterprise as my } from '../db/schema.cds';

@path: '/service/ai_enterprise'
@requires: 'authenticated-user'
service ai_enterpriseSrv {
  @odata.draft.enabled
  entity Customers as projection on my.Customers;
  @odata.draft.enabled
  entity Products as projection on my.Products;
  @odata.draft.enabled
  entity Purchases as projection on my.Purchases;
  @odata.draft.enabled
  entity Redemptions as projection on my.Redemptions;
}