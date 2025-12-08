"use client";

import { useEffect, useState } from "react";
import { Star, MessageSquare } from "lucide-react";
import { Card } from "../components/Card";
import { Input } from "../components/Input";
import Notification from "../components/Notification";
import http from "../..//lib/api/axios";
import path from "../utils/path";

const FEEDBACK_API_URL = path.api.feedbacks;

const inputList = [
  {
    label: "Name (Optional)",
    name: "name",
    type: "text",
    placeholder: "Your Name",
    required: false,
  },
  {
    label: "Email (Optional)",
    name: "email",
    type: "email",
    placeholder: "Your Email",
    required: false,
  },
];

type FeedbackType = {
  _id: string;
  username?: string;
  email?: string;
  feedbackType?: string;
  rating?: number;
  message: string;
  createdAt: string;
  updatedAt?: string;
};

const ViewFeedbacks = () => {
  const [feedbacks, setFeedbacks] = useState<FeedbackType[]>([]);
  useEffect(() => {
    const fetchFeedbacks = async () => {
      try {
        await http({ method: "get", url: FEEDBACK_API_URL }).then((res) => {
          setFeedbacks(res.data.slice(0, 5));
          console.log(res.data.slice(0, 1));
        });
      } catch (error) {
        console.error("Error fetching feedbacks:", error);
      }
    };
    fetchFeedbacks();
  }, []);
  return (
    <div className="max-w-7xl mx-auto m-2">
      <h2 className="text-2xl font-semibold mb-6">Recent Feedbacks</h2>
      {feedbacks.length === 0 && (
        <p className="text-gray-500">No feedbacks available yet.</p>
      )}
      {feedbacks.map((fb) => (
        <div key={fb._id} className="mb-4 p-4 rounded-lg shadow-sm bg-white">
          <h3 className="text-lg font-semibold mb-2">
            {fb.username ? `${fb.username?.slice(0, 2)}****` : "Anonymous"}
          </h3>
          <p className="text-sm text-gray-500 mb-2">
            {new Date(fb.createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            })}
          </p>
          <div className="flex space-x-4 mb-2">
            <span className="mb-2">Type: {fb.feedbackType}</span>
            <span className="mb-2">Rating: {fb.rating} / 5</span>
          </div>
          <p className="border border-gray-200 rounded-lg p-2 pb-10">
            {fb.message}
          </p>
        </div>
      ))}
    </div>
  );
  // This component can be implemented to fetch and display feedbacks from the API
};
// Custom Star Rating Component
const StarRating = ({
  rating,
  setRating,
}: {
  rating: number;
  setRating: (rating: number) => void;
}) => {
  return (
    <div className="flex space-x-1 justify-center md:justify-start">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={30}
          className={`cursor-pointer transition-colors duration-200 ${
            star <= rating
              ? "text-yellow-400 fill-yellow-400"
              : "text-gray-300 hover:text-yellow-300 hover:fill-yellow-300"
          }`}
          onClick={() => setRating(star)}
        />
      ))}
    </div>
  );
};
export default function FeedbackPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    feedbackType: "Suggestion",
    rating: 0,
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState({
    message: "",
    type: "" as "success" | "error",
    isVisible: false,
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    console.log(formData);

    try {
      const response = await http({
        method: "post",
        url: FEEDBACK_API_URL,
        data: {
          ...formData,
        },
      });
      if (response.status === 200) {
        setNotification({
          message:
            "Thank you for your feedback! We appreciate you taking the time.",
          type: "success",
          isVisible: true,
        });
        // Reset form (optional)
      }
    } catch (error) {
      setNotification({
        message:
          "There was an error submitting your feedback. Please try again later.",
        type: "error",
        isVisible: true,
      });
    } finally {
      setFormData({
        name: "",
        email: "",
        feedbackType: "Suggestion",
        rating: 0,
        message: "",
      });
      setIsSubmitting(false);
    }
  };
  useEffect(() => {
    if (notification.isVisible) {
      const timer = setTimeout(() => {
        setNotification((prev) => ({ ...prev, isVisible: false }));
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [notification.isVisible]);

  return (
    <>
      <Notification
        message={notification.message}
        type={notification.type}
        isVisible={notification.isVisible}
      />
      <div className="max-w-7xl mx-auto p-4  gap-6 ">
        <Card className="m-2" title="Share Your Feedback">
          <p className="text-lg text-gray-500 mb-8 text-center md:text-left">
            Help us improve! We'd love to hear your thoughts on our service.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* User Info Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {inputList.map((input) => (
                <div key={input.name} className="mb-4">
                  <Input
                    label={input.label}
                    name={input.name}
                    type={input.type}
                    value={
                      input.name === "name" ? formData.name : formData.email
                    }
                    onChange={(e) =>
                      input.name === "name"
                        ? setFormData((prev) => ({
                            ...prev,
                            name: e.target.value,
                          }))
                        : setFormData((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                    }
                    placeholder={input.placeholder}
                    required={input.required}
                    className="block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out"
                  />
                </div>
              ))}
            </div>

            {/* Type and Rating Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Feedback Type */}
              <div>
                <label
                  htmlFor="type"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Feedback Type
                </label>
                <select
                  id="type"
                  value={formData.feedbackType}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      feedbackType: e.target.value,
                    }))
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out appearance-none bg-white pr-8"
                >
                  <option>Suggestion</option>
                  <option>Bug Report</option>
                  <option>General Comment</option>
                  <option>Feature Request</option>
                </select>
              </div>

              {/* Rating */}
              <div>
                <label
                  htmlFor="rating"
                  className="block text-sm font-medium text-gray-700 mb-3"
                >
                  Overall Rating
                </label>
                <StarRating
                  rating={formData.rating}
                  setRating={(newRating) =>
                    setFormData((prev) => ({ ...prev, rating: newRating }))
                  }
                />
              </div>
            </div>

            {/* Message Area */}
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Your Message
              </label>
              <div className="relative">
                <textarea
                  id="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      message: e.target.value,
                    }))
                  }
                  className="w-full px-4 pt-3 pb-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out resize-none"
                  placeholder="Tell us what you think..."
                />
                <div className="absolute top-3 right-3 text-gray-400">
                  <MessageSquare className="h-5 w-5" />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting || formData.message.length === 0}
                className={`w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-lg text-lg font-semibold text-white transition duration-300 ease-in-out ${
                  isSubmitting || formData.message.length === 0
                    ? "bg-blue-300 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 transform hover:scale-[1.005]"
                }`}
              >
                {isSubmitting ? (
                  <>
                    <svg
                      className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Sending...
                  </>
                ) : (
                  "Send Feedback"
                )}
              </button>
            </div>
          </form>

          <p className="mt-8 text-center text-sm text-gray-400">
            Your privacy is important to us. All feedback is kept confidential.
          </p>
        </Card>
        <ViewFeedbacks />
      </div>
    </>
  );
}
