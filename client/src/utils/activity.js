import { formatLabel } from "./format";

// How each logged action reads in the interface: a short label for tags and
// a phrase that completes "<person> ...".
const ACTIONS = {
  USER_LOGGED_IN: { label: "Signed in", phrase: "signed in" },
  USER_REGISTERED: { label: "Registered", phrase: "created an account" },
  EMAIL_VERIFIED: { label: "Email verified", phrase: "verified their email" },
  PASSWORD_CHANGED: { label: "Password changed", phrase: "changed their password" },
  USER_PROFILE_UPDATED: { label: "Profile updated", phrase: "updated a profile" },
  USER_CREATED: { label: "User created", phrase: "created a user" },
  USER_DELETED: { label: "User deleted", phrase: "deleted a user" },
  USER_ROLE_CHANGED: { label: "Role changed", phrase: "changed a user's role" },
  USER_ACTIVATED: { label: "User activated", phrase: "activated a user" },
  USER_DEACTIVATED: { label: "User deactivated", phrase: "deactivated a user" },
  AGRONOMIST_SPECIALTIES_UPDATED: { label: "Specialties updated", phrase: "updated an agronomist's specialties" },
  CATEGORY_CREATED: { label: "Category created", phrase: "created a category" },
  CATEGORY_UPDATED: { label: "Category updated", phrase: "updated a category" },
  CATEGORY_DELETED: { label: "Category deleted", phrase: "deleted a category" },
  CROP_CREATED: { label: "Crop created", phrase: "added a crop" },
  CROP_UPDATED: { label: "Crop updated", phrase: "updated a crop" },
  CROP_DELETED: { label: "Crop deleted", phrase: "deleted a crop" },
  CROP_ACTIVATED: { label: "Crop shown", phrase: "made a crop visible" },
  CROP_DEACTIVATED: { label: "Crop hidden", phrase: "hid a crop" },
  REQUEST_CREATED: { label: "Request sent", phrase: "sent a request" },
  REQUEST_UPDATED: { label: "Request edited", phrase: "edited a request" },
  REQUEST_ASSIGN: { label: "Request assigned", phrase: "assigned a request" },
  REQUEST_START: { label: "Request started", phrase: "started working on a request" },
  REQUEST_ANSWER: { label: "Request answered", phrase: "answered a request" },
  REQUEST_REJECT: { label: "Request rejected", phrase: "rejected a request" },
  REQUEST_CANCEL: { label: "Request cancelled", phrase: "cancelled a request" },
  REQUEST_CLOSE: { label: "Request closed", phrase: "closed a request" },
  REQUEST_ATTACHMENTS_ADDED: { label: "Photos added", phrase: "added photos to a request" },
  REQUEST_ATTACHMENT_DELETED: { label: "Photo removed", phrase: "removed a photo from a request" },
  FEEDBACK_SUBMITTED: { label: "Review submitted", phrase: "wrote a review" },
  FEEDBACK_APPROVED: { label: "Review approved", phrase: "approved a review" },
  FEEDBACK_REJECTED: { label: "Review rejected", phrase: "rejected a review" },
  FEEDBACK_DELETED: { label: "Review deleted", phrase: "deleted a review" },
  CONTACT_MESSAGE_UPDATED: { label: "Message updated", phrase: "updated a contact message" },
  CONTACT_MESSAGE_DELETED: { label: "Message deleted", phrase: "deleted a contact message" },
};

const sentenceCase = (value) => {
  const text = formatLabel(value).toLowerCase();
  return text.charAt(0).toUpperCase() + text.slice(1);
};

export const activityLabel = (action) => ACTIONS[action]?.label ?? sentenceCase(action);

export const activityPhrase = (action) => ACTIONS[action]?.phrase ?? formatLabel(action).toLowerCase();

// Actions a person does to their own account have no separate target worth showing.
export const isSelfAction = (activity) =>
  activity.entity_type === "user" && String(activity.entity_id) === String(activity.user_id);

export const ENTITY_NAMES = {
  user: "User",
  category: "Category",
  crop: "Crop",
  request: "Request",
  feedback: "Review",
  contact: "Contact message",
};
