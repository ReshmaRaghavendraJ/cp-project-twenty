import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function Postfeedback() {
  const [projectlist, setProjectlist] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [ratings, setRatings] = useState(0);
  const [hover, setHover] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const cltid = sessionStorage.getItem("cltid");

  useEffect(() => {
    displayproject();
  }, []);

  function displayproject() {
    axios
      .get(`http://localhost:8080/displayproject/${cltid}`)
      .then((res) => setProjectlist(res.data))
      .catch((err) => toast.error(err.response?.data));
  }

  function openFeedbackModal(projectid) {
    setSelectedProject(projectid);
    setFeedback("");
    setRatings(0);
    setOpenModal(true);
  }

  function submitFeedback() {
    if (!feedback.trim()) {
      toast.error("Feedback cannot be empty!");
      return;
    }
    if (ratings === 0) {
      toast.error("Please select a rating!");
      return;
    }
    axios
      .post(`http://localhost:8080/postfeedback/${selectedProject}/${cltid}`, {
        feedback: feedback,
        ratings: ratings,
      })
      .then(() => {
        toast.success("Feedback posted successfully!");
        setOpenModal(false);
        displayproject(); // refresh list if needed
      })
      .catch((err) => toast.error(err.response?.data));
  }

  return (
    <>
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text mb-6 text-center">
          Post Feedback
        </h1>

        {projectlist.length === 0 ? (
          <h3 className="text-center font-bold text-gray-500 italic">
            No Project found.
          </h3>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectlist.map((item) => (
              <div
                key={item.projectid}
                className="bg-white shadow-lg rounded-2xl p-6 border border-gray-200 hover:shadow-2xl transition-all"
              >
                <h2 className="text-xl font-bold text-gray-800 mb-2">
                  {item.projectname}
                </h2>
                <p className="text-gray-600 mb-1">
                  <strong>Project Id:</strong> {item.projectid}
                </p>
                <p className="text-gray-600 mb-1">
                  <strong>Description:</strong> {item.description}
                </p>
                <p className="text-gray-600 mb-1">
                  <strong>Status:</strong>{" "}
                  <span
                    className={`px-3 py-1 rounded-full text-md font-bold ${
                      item.status === "Completed" &&
                      "bg-green-200 text-green-700"
                    }`}
                  >
                    {item.status}
                  </span>
                </p>
                <br />
                <button
                  className="bg-red-600 hover:bg-red-700 text-white text-sm py-2.5 px-5 mb-2 rounded-xl transition duration-300"
                  onClick={() => openFeedbackModal(item.projectid)}
                >
                  Post Feedback
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Feedback Modal */}
      {openModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm">
          <div className="bg-white rounded-lg shadow-lg w-96 p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Post Feedback
            </h2>

            {/* ⭐ Rating Stars */}
            <div className="flex mb-4">
              {[...Array(5)].map((star, index) => {
                const ratingValue = index + 1;
                return (
                  <button
                    key={index}
                    type="button"
                    className="text-2xl cursor-pointer"
                    onClick={() => setRatings(ratingValue)}
                    onMouseEnter={() => setHover(ratingValue)}
                    onMouseLeave={() => setHover(null)}
                  >
                    <span
                      className={`${
                        ratingValue <= (hover || ratings)
                          ? "text-yellow-400"
                          : "text-gray-300"
                      }`}
                    >
                      ★
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Feedback Text */}
            <textarea
              className="w-full border rounded-md p-2 mb-4"
              rows="4"
              placeholder="Write your feedback..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
            />

            {/* Action Buttons */}
            <div className="flex justify-end gap-2">
              <button
                className="px-4 py-2 rounded-md border border-gray-300 text-gray-600 hover:bg-gray-100"
                onClick={() => setOpenModal(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 rounded-md bg-green-600 text-white hover:bg-green-700"
                onClick={submitFeedback}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
