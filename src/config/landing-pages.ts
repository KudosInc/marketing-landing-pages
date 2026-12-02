export const exitIntentModalsEnabled = false;
export const landingPageHeaderActionsEnabled = false;

export const shortLandingPageFormEnabled = true;

export function landingPageFormId(originalFormId = '752783ec-f67e-493a-8251-642812d70938') {
  return shortLandingPageFormEnabled
    ? '9665d85f-7d09-4a63-a21f-5553f2b5b5cf'
    : originalFormId;
}
