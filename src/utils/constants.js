export const API_BASE_URL = "http://localhost:8000";

// Change for production
// For Android emulator: 'http://10.0.2.2:8000'
// For iOS simulator: 'http://localhost:8000'
// For physical device: 'http://YOUR_COMPUTER_IP:8000'

export const OVERLAY_TYPES = {
  TEXT: "text",
  IMAGE: "image",
  VIDEO: "video",
};

export const JOB_STATUS = {
  PENDING: "pending",
  PROCESSING: "processing",
  COMPLETED: "completed",
  FAILED: "failed",
};

export const DEFAULT_OVERLAY = {
  text: {
    type: "text",
    content: "Sample Text",
    x: 0.1,
    y: 0.1,
    start_time: 1.0,
    end_time: 5.0,
    font_size: 24,
    color: "white",
  },
  image: {
    type: "image",
    content: "",
    x: 0.7,
    y: 0.7,
    start_time: 2.0,
    end_time: 6.0,
    width: 0.2,
    height: 0.2,
  },
  video: {
    type: "video",
    content: "",
    x: 0.5,
    y: 0.8,
    start_time: 3.0,
    end_time: 8.0,
    width: 0.3,
    height: 0.2,
  },
};
