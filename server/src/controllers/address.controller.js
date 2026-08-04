import Address from "../models/Address.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";

/* -------------------------------------------------------------------------- */
/*                               GET ADDRESSES                                */
/* -------------------------------------------------------------------------- */

export const getAddresses = async (
  req,
  res
) => {

  const addresses =
    await Address.find({
      user: req.user._id,
    }).sort({
      isDefault: -1,
      createdAt: -1,
    });

  return res.json(
    new ApiResponse(
      200,
      "Addresses fetched successfully",
      addresses
    )
  );

};

/* -------------------------------------------------------------------------- */
/*                               ADD ADDRESS                                  */
/* -------------------------------------------------------------------------- */

export const createAddress = async (
  req,
  res
) => {

  const {
    fullName,
    phone,
    email,
    addressLine1,
    addressLine2,
    landmark,
    city,
    state,
    country,
    pincode,
    type,
    isDefault,
  } = req.body;

  if (isDefault) {
    await Address.updateMany(
      { user: req.user._id },
      { isDefault: false }
    );
  }

  const address =
    await Address.create({
      user: req.user._id,

      fullName,

      phone,

      email,

      addressLine1,

      addressLine2,

      landmark,

      city,

      state,

      country,

      pincode,

      type,

      isDefault,
    });

  return res.status(201).json(
    new ApiResponse(
      201,
      "Address added successfully",
      address
    )
  );

};

/* -------------------------------------------------------------------------- */
/*                              UPDATE ADDRESS                                */
/* -------------------------------------------------------------------------- */

export const updateAddress = async (
  req,
  res
) => {

  const address =
    await Address.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

  if (!address) {
    throw new ApiError(
      404,
      "Address not found"
    );
  }

  if (req.body.isDefault) {
    await Address.updateMany(
      { user: req.user._id },
      { isDefault: false }
    );
  }

  Object.assign(address, req.body);

  await address.save();

  return res.json(
    new ApiResponse(
      200,
      "Address updated successfully",
      address
    )
  );

};

/* -------------------------------------------------------------------------- */
/*                              DELETE ADDRESS                                */
/* -------------------------------------------------------------------------- */

export const deleteAddress = async (
  req,
  res
) => {

  const address =
    await Address.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

  if (!address) {
    throw new ApiError(
      404,
      "Address not found"
    );
  }

  await address.deleteOne();

  return res.json(
    new ApiResponse(
      200,
      "Address deleted successfully"
    )
  );

};

/* -------------------------------------------------------------------------- */
/*                           SET DEFAULT ADDRESS                              */
/* -------------------------------------------------------------------------- */

export const setDefaultAddress = async (
  req,
  res
) => {

  await Address.updateMany(
    { user: req.user._id },
    { isDefault: false }
  );

  const address =
    await Address.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

  if (!address) {
    throw new ApiError(
      404,
      "Address not found"
    );
  }

  address.isDefault = true;

  await address.save();

  return res.json(
    new ApiResponse(
      200,
      "Default address updated",
      address
    )
  );

};