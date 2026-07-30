const checkEligibility = (donor) => {
  const reasons = [];
  let eligible = true;

  const age = Number(donor.age);
  if (isNaN(age) || age < 18 || age > 65) {
    eligible = false;
    reasons.push('Age must be between 18 and 65.');
  }

  if (donor.lastDonationDate && donor.lastDonationDate !== '' && !isNaN(new Date(donor.lastDonationDate).getTime())) {
    const lastDonation = new Date(donor.lastDonationDate);
    const ninetyDaysAgo = new Date();
    ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);
    
    if (lastDonation > ninetyDaysAgo) {
      eligible = false;
      reasons.push('Must wait at least 90 days between donations.');
    }
  }

  if (donor.isAvailable === false) {
    eligible = false;
    reasons.push('Donor marked as unavailable.');
  }

  return { eligible, reasons };
};

module.exports = { checkEligibility };
