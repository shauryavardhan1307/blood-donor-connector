const ALL_BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const compatibilityMatrix = {
  'A+': { canDonateTo: ['A+', 'AB+'], canReceiveFrom: ['A+', 'A-', 'O+', 'O-'] },
  'A-': { canDonateTo: ['A+', 'A-', 'AB+', 'AB-'], canReceiveFrom: ['A-', 'O-'] },
  'B+': { canDonateTo: ['B+', 'AB+'], canReceiveFrom: ['B+', 'B-', 'O+', 'O-'] },
  'B-': { canDonateTo: ['B+', 'B-', 'AB+', 'AB-'], canReceiveFrom: ['B-', 'O-'] },
  'AB+': { canDonateTo: ['AB+'], canReceiveFrom: ALL_BLOOD_GROUPS },
  'AB-': { canDonateTo: ['AB+', 'AB-'], canReceiveFrom: ['AB-', 'A-', 'B-', 'O-'] },
  'O+': { canDonateTo: ['O+', 'A+', 'B+', 'AB+'], canReceiveFrom: ['O+', 'O-'] },
  'O-': { canDonateTo: ALL_BLOOD_GROUPS, canReceiveFrom: ['O-'] }
};

const canDonateTo = (donorGroup, recipientGroup) => {
  if (!compatibilityMatrix[donorGroup]) return false;
  return compatibilityMatrix[donorGroup].canDonateTo.includes(recipientGroup);
};

const canReceiveFrom = (recipientGroup, donorGroup) => {
  if (!compatibilityMatrix[recipientGroup]) return false;
  return compatibilityMatrix[recipientGroup].canReceiveFrom.includes(donorGroup);
};

const getCompatibleDonors = (recipientBloodGroup) => {
  if (!compatibilityMatrix[recipientBloodGroup]) return [];
  return compatibilityMatrix[recipientBloodGroup].canReceiveFrom;
};

module.exports = {
  ALL_BLOOD_GROUPS,
  canDonateTo,
  canReceiveFrom,
  getCompatibleDonors
};
