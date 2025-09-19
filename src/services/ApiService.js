import axios from "axios";
import { API_BASE_URL } from "../utils/constants";

class ApiService {
  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      timeout: 30000,
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  }

  async uploadVideo(videoUri, overlays) {
    try {
      const formData = new FormData();

      // Add video file
      formData.append("video", {
        uri: videoUri,
        type: "video/mp4",
        name: "video.mp4",
      });

      // Add overlays metadata
      if (overlays && overlays.length > 0) {
        formData.append("overlays", JSON.stringify(overlays));
      }

      console.log("Uploading video with overlays:", overlays);

      const response = await this.api.post("/upload", formData);
      return response.data;
    } catch (error) {
      console.error("Upload error:", error.response?.data || error.message);
      throw new Error(error.response?.data?.detail || "Upload failed");
    }
  }

  async getJobStatus(jobId) {
    try {
      const response = await this.api.get(`/status/${jobId}`);
      return response.data;
    } catch (error) {
      console.error(
        "Status check error:",
        error.response?.data || error.message
      );
      throw new Error(error.response?.data?.detail || "Status check failed");
    }
  }

  async downloadResult(jobId) {
    try {
      const response = await this.api.get(`/result/${jobId}`, {
        responseType: "blob",
      });
      return response.data;
    } catch (error) {
      console.error("Download error:", error.response?.data || error.message);
      throw new Error(error.response?.data?.detail || "Download failed");
    }
  }

  async healthCheck() {
    try {
      const response = await this.api.get("/");
      return response.data;
    } catch (error) {
      console.error("Health check error:", error);
      throw new Error("Backend connection failed");
    }
  }
}

export default new ApiService();
