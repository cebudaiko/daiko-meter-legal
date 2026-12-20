// A display-only contract; never read tax information from a stored trip.
export const IOS_SIMPLE_RECEIPT_POLICY = 'ios-simple-tax10-floor';
export const INCLUDED_TAX_LABEL = '内消費税額（10%）';

export function simpleReceiptDisplayPolicy(documentRef) {
  const data = documentRef?.body?.dataset;
  return data?.distribution === 'retail' && data.productId === 'meter_simple_lifetime'
    && data.meterFace === 'simple' && data.receiptDisplayPolicy === IOS_SIMPLE_RECEIPT_POLICY
    ? IOS_SIMPLE_RECEIPT_POLICY : undefined;
}

export function includedTaxAmount(model) {
  if (model?.displayPolicy !== IOS_SIMPLE_RECEIPT_POLICY) return null;
  const total = model.totalFare;
  if (!Number.isSafeInteger(total) || total < 0) throw new TypeError('Invalid receipt total');
  // 10 / 110 = 1 / 11. Integer arithmetic avoids overflow and rounding up.
  return Number(BigInt(total) / 11n);
}

// Use only for fixed UI strings, never for issuer, addressee, note or other user data.
export function receiptDisplayText(model, text) {
  return model?.displayPolicy === IOS_SIMPLE_RECEIPT_POLICY ? text.replaceAll('領収証', '領収書') : text;
}
