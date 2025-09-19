export const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
};

export const validateOverlay = (overlay) => {
  const errors = [];

  if (!overlay.type) {
    errors.push("Overlay type is required");
  }

  if (overlay.start_time >= overlay.end_time) {
    errors.push("End time must be greater than start time");
  }

  if (overlay.start_time < 0) {
    errors.push("Start time cannot be negative");
  }

  if (overlay.x < 0 || overlay.x > 1) {
    errors.push("X position must be between 0 and 1");
  }

  if (overlay.y < 0 || overlay.y > 1) {
    errors.push("Y position must be between 0 and 1");
  }

  if (overlay.type === "text" && !overlay.content) {
    errors.push("Text content is required");
  }

  return errors;
};

export const generateUniqueId = () => {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
};
