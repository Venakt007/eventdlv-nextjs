import axios from "axios";
import { handleApiCall } from "./apiUtils";

const API_URL = process.env.NEXT_PUBLIC_API_URL + "/api/v1/hashtag";



// Get Event By Hashtag
export const getEventByHashtag = async (hashtag) => {

    return await handleApiCall(async () => {
        try {
            const response = await axios.get(`${API_URL}/hashtag/${hashtag}`, {
                withCredentials: true,
            })
            return response.data.data;
        } catch (error) {
            console.error("Error fetching events by hashtag:", error.response?.data || error.message);
            throw error;
        }
    });
};