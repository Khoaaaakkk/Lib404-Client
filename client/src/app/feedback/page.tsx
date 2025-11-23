"use client";

import { useEffect, useState } from "react";
import { Star, MessageSquare } from "lucide-react";
import { Card } from "../components/Card";
import { Input } from "../components/Input";
import axios from "../..//lib/api/axios";
import path from "../utils/path";

const Notification = ({
  message,
  type,
  isVisible,
  onClose,
}: {
  message: string;
  type?: "success" | "error";
  isVisible: boolean;
  onClose: () => void;
}) => {
  if (!isVisible) return null;

  const typeClasses = {
    success: "bg-green-100 text-green-800 border-green-400",
    error: "bg-red-100 text-red-800 border-red-400",
  };

  return (
    <div
      className={`fixed top-4 left-1/2 -translate-x-1/2 p-4 rounded-lg border shadow-lg z-50 transition-all duration-300 ease-in-out w-11/12 md:w-auto max-w-lg ${typeClasses[type]}`}
      role="alert"
    >
      <div className="flex justify-between items-center">
        <span>{message}</span>
        <button onClick={onClose} className="ml-4 font-bold">
          &times;
        </button>
      </div>
    </div>
  );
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

export default function FeedbackPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [feedbackType, setFeedbackType] = useState("Suggestion");
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState({
    message: "",
    type: "success",
    isVisible: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // API call delay
    setTimeout(async () => {
      // console.log({
      //   name,
      //   email,
      //   feedbackType,
      //   rating,
      //   message,
      // });
      // Here you would typically send the feedback to your server
      try {
        const response = await axios.post(
          path.api.feedback,
          JSON.stringify({ name, email, feedbackType, rating, message }),
          {
            headers: { "Content-Type": "application/json" },
            withCredentials: true,
          }
        );
        // Show success notification
        if (response.status === 200) {
          setNotification({
            message:
              "Thank you for your feedback! We appreciate you taking the time.",
            type: "success",
            isVisible: true,
          });

          // Reset form (optional)
          setName("");
          setEmail("");
          setFeedbackType("Suggestion");
          setRating(0);
          setMessage("");

          setIsSubmitting(false);
        }
      } catch (error) {
        setNotification({
          message:
            "There was an error submitting your feedback. Please try again later.",
          type: "error",
          isVisible: true,
        });
        setIsSubmitting(false);
      }
    }, 1500);
  };

  const closeNotification = () => {
    setNotification({ ...notification, isVisible: false });
  };

  return (
    <>
      <Card title="Share Your Feedback">
        <Notification
          message={notification.message}
          type={notification.type}
          isVisible={notification.isVisible}
          onClose={closeNotification}
        />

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
                  onChange={(e) =>
                    input.name === "name"
                      ? setName(e.target.value)
                      : setEmail(e.target.value)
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
                value={feedbackType}
                onChange={(e) => setFeedbackType(e.target.value)}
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
              <StarRating rating={rating} setRating={setRating} />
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
                value={message}
                onChange={(e) => setMessage(e.target.value)}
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
              disabled={isSubmitting || message.length === 0}
              className={`w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-lg text-lg font-semibold text-white transition duration-300 ease-in-out ${
                isSubmitting || message.length === 0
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
    </>
  );
}
