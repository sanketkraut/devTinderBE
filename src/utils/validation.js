const validateSignUpData = (req) => {
  // just a helper utility
};

const validateEditProfileFields = (req) => {
  const allowedEditFields = [
    "firstName",
    "lastName",
    "emailId",
    "age",
    "gender",
    "photoUrl",
    "about",
    "skills",
  ];

  const isEditAllowed = Object.keys(req.body).every((field) =>
    allowedEditFields.includes(field),
  );
  return isEditAllowed;
};

const validateUpdatePasswordFields = (req) => {
  const requiredPasswordFields = ["oldPassword", "newPassword"];
  const bodyKeys = Object.keys(req.body);
  const requiredPasswordFieldsSet = new Set(requiredPasswordFields);

  const isPasswordUpdateAllowed =
    bodyKeys.length === requiredPasswordFields.length &&
    bodyKeys.every((field) => requiredPasswordFieldsSet.has(field));

  return isPasswordUpdateAllowed;
};

module.exports = {
  validateSignUpData,
  validateEditProfileFields,
  validateUpdatePasswordFields,
};
