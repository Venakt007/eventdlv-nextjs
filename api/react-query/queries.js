import { useQuery } from "@tanstack/react-query";
import {
  createEvent,
  getAllPublishedEventByOrgId,
  getAllPublishedEvents,
  getEventById,
  likeEvent,
} from "../event";
import { useMutation } from "@tanstack/react-query";
import {
  applyOrganiser,
  getAllEventByOrgId,
  getAllEventByOrgIdPaginated,
} from "../organiser";
import { toast } from "sonner";
import { getOrganiserById } from "../organiser";
import { getEventByHashtag } from "../hashtag";

//------------------Event Routes Start------------------//

// Create Event
export const useCreateEvent = () => {
  return useMutation({
    mutationFn: (data) => createEvent(data),
    onSuccess: (data) => {
      console.log("Event created successfully", data);
    },
    onError: (error) => {
      toast.error(error.message);
      console.error("Error creating Event:", error);
    },
  });
};

// Get All Published Events
export const useGetAllPublisedEvent = (filters) => {
  return useQuery({
    queryKey: ["allEvent", filters],
    queryFn: () => getAllPublishedEvents(filters),
    onSuccess: (data) => {
      console.log("Events fetched successfully:", data);
    },
    onError: (error) => {
      console.error("Error fetching Events:", error);
    },
  });
};

// Get Search Events
export const useSearchEvents = (filterParams) => {
  return useQuery({
    queryKey: ["publishedEvents", filterParams],
    queryFn: () => {
      if (
        !filterParams ||
        !filterParams.title ||
        filterParams.title.trim().length === 0
      ) {
        return Promise.resolve([]);
      }
      return getAllPublishedEvents(filterParams);
    },
    enabled:
      !!filterParams &&
      !!filterParams.title &&
      filterParams.title.trim().length > 0,
    onSuccess: (data) => {
      console.log("Published events fetched successfully:", data);
    },
    onError: (error) => {
      console.error("Error fetching published events:", error);
    },
  });
};

// Event By ID
export const useGetEventById = (id) => {
  return useQuery({
    queryKey: ["eventbyid", id],
    queryFn: () => getEventById(id),
    enabled: !!id,
    onSuccess: (data) => {
      console.log("Event fetched successfully:", data);
    },
    onError: (error) => {
      console.error("Error fetching Event:", error);
    },
  });
};

// Use Like Event *******{Secured}*******
export const useLikeEvent = () => {
  return useMutation({
    mutationFn: (eventId) => likeEvent(eventId),
    onSuccess: (data) => {
      console.log("Event liked successfully:", data);
    },
    onError: (error) => {
      console.error("Error liking Event:", error);
    },
  });
};

//------------------Event Routes End------------------//

//------------------Organiser Routes Start----------------//

export const useApplyOrganiser = () => {
  return useMutation({
    mutationFn: async (data) => {
      return await applyOrganiser(data);
    },
    onSuccess: (response) => {
      console.log(response);
    },
    onError: (error) => {
      console.error("Organiser application error:", error);
    },
  });
};

// Get All Events By Organiser ID
export const useGetAllEventByOrgId = (id, datetype) => {
  return useQuery({
    queryKey: ["eventbyorgid", id, datetype],
    queryFn: () => getAllEventByOrgId(id, datetype),
    enabled: !!id,
    onSuccess: (data) => {
      console.log("All Events fetched successfully:", data);
    },
    onError: (error) => {
      console.error("Error fetching Events:", error);
    },
  });
};

export const useGetAllPublicEventByOrgId = (id, page = 1, limit = 5) => {
  return useQuery({
    queryKey: ["eventbyorgid", id, page, limit],
    queryFn: () => getAllPublishedEventByOrgId(id, page, limit),
    enabled: !!id,
    onSuccess: (data) => {
      console.log("All Events fetched successfully:", data);
    },
    onError: (error) => {
      console.error("Error fetching Events:", error);
    },
  });
};

export const useGetOrganiserById = (id) => {
  return useQuery({
    queryKey: ["organiserbyid", id],
    queryFn: () => getOrganiserById(id),
    enabled: !!id,
    onSuccess: (data) => {
      console.log("Organiser fetched successfully:", data);
    },
    onError: (error) => {
      console.error("Error fetching Organiser:", error);
    },
  });
};

//------------------Organiser Routes End------------------//

//------------------Hashtag Routes Start------------------//

export const useGetEventByHashtag = (hashtagId) => {
  return useQuery({
    queryKey: ["hashtagid", hashtagId],
    queryFn: () => getEventByHashtag(hashtagId),
    enabled: !!hashtagId,
    onSuccess: (data) => {
      console.log("Event fetched successfully:", data);
    },
    onError: (error) => {
      console.error("Error fetching Event:", error);
    },
  });
};

//------------------Hashtag Routes End------------------//
