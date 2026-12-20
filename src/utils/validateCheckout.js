export function validateCheckout(form) {
  const errors = {};

  if (form.name.trim().length < 3) {
    errors.name = 'নাম অন্তত ৩ অক্ষরের হতে হবে';
  }

  if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
    errors.phone = 'সঠিক ১০ সংখ্যার মোবাইল নম্বর দিন (৬–৯ দিয়ে শুরু)';
  }

  if (form.address.trim().length < 10) {
    errors.address = 'পুরো ঠিকানা লিখুন (অন্তত ১০ অক্ষর)';
  }

  if (!/^[1-9]\d{5}$/.test(form.pincode.trim())) {
    errors.pincode = 'সঠিক ৬ সংখ্যার পিনকোড দিন';
  }

  return errors;
}