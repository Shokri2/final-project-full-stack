export const REQUEST_STATUS_OPTIONS = [
  { value: "pending", label: "Pending" },
  { value: "assigned", label: "Assigned" },
  { value: "in_progress", label: "In Progress" },
  { value: "answered", label: "Answered" },
  { value: "closed", label: "Closed" },
  { value: "rejected", label: "Rejected" },
  { value: "cancelled", label: "Cancelled" },
];

export const PRIORITY_OPTIONS = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

// What the status bar on a request page says, written for whoever is looking at it.
export const STATUS_DESCRIPTIONS = {
  farmer: {
    pending: "Waiting for the admin to assign an agronomist.",
    assigned: "An agronomist has been assigned and will start soon.",
    in_progress: "An agronomist is working on your request.",
    answered: "Your answer is ready. Close the request once your problem is solved.",
    closed: "This consultation is complete.",
    rejected: "This request was rejected. The reason is shown below.",
    cancelled: "You cancelled this request.",
  },
  agronomist: {
    pending: "Waiting for the admin to assign it.",
    assigned: "Assigned to you. Start work when you're ready.",
    in_progress: "You're working on this request. Write your answer when it's ready.",
    answered: "You answered. The farmer will close the request once it's solved.",
    closed: "The farmer closed this consultation.",
    rejected: "This request was rejected.",
    cancelled: "The farmer cancelled this request.",
  },
  admin: {
    pending: "Waiting for you to assign an agronomist.",
    assigned: "Assigned. The agronomist hasn't started yet.",
    in_progress: "The agronomist is working on it.",
    answered: "Answered. Waiting for the farmer to close it.",
    closed: "This consultation is complete.",
    rejected: "This request was rejected.",
    cancelled: "The farmer cancelled this request.",
  },
};

// Label for one step in a request's history. The first step is the farmer sending it.
export const historyStepLabel = (step) =>
  step.to_status === "pending" && !step.from_status ? "Sent" : null;

// Requests that ended without an answer.
export const ENDED_WITHOUT_ANSWER = ["rejected", "cancelled"];

export const MAX_IMAGES = 3;
export const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
