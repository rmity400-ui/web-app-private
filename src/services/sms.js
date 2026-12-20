export function buildSMSUri(phone, body) {
  const cleanedPhone = phone.trim().replace(/[^\d+]/g, '');
  const encodedBody = encodeURIComponent(body);
  
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || 
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  if (isIOS) {
    return `sms:${cleanedPhone};body=${encodedBody}`;
  }
  return `sms:${cleanedPhone}?body=${encodedBody}`;
}

export function triggerSMSComposer(phone, body) {
  if (!phone || !phone.trim()) {
    throw new Error('A valid phone number is required.');
  }
  const uri = buildSMSUri(phone, body);
  window.location.href = uri;
  return true;
}

export function validatePhoneNumber(phone) {
  const regex = /^\+?[1-9]\d{1,14}$/;
  return regex.test(phone.trim().replace(/[\s\-()]/g, ''));
}
