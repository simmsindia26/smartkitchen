import Contact from "../models/Contact.js";
import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";

export const createContact = async (req, res) => {
  const contact = await Contact.create(req.body);

  res.status(201).json(
    new ApiResponse(
      201,
      "Message sent successfully",
      contact
    )
  );
};

export const getContacts = async (req, res) => {
  const contacts = await Contact.find().sort({
    createdAt: -1,
  });

  res.json(
    new ApiResponse(
      200,
      "Contacts fetched successfully",
      contacts
    )
  );
};

export const markAsRead = async (req, res) => {
  const contact = await Contact.findById(req.params.id);

  if (!contact) {
    throw new ApiError(404, "Message not found");
  }

  contact.isRead = true;

  await contact.save();

  res.json(
    new ApiResponse(
      200,
      "Marked as read",
      contact
    )
  );
};