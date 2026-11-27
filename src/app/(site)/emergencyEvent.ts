export const OPEN_EMERGENCY_EVENT = 'mgrh:open-emergency';

export function openEmergencyPopup() {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new Event(OPEN_EMERGENCY_EVENT));
}
