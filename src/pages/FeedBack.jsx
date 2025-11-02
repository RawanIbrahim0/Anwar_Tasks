import { useState } from 'react';
import {UseFeedback} from '../components/UseFeedback';

function FeedBack() {
  const [newFeedback, setNewFeedback] = useState('');
  const { feedbacks, addFeedback, editFeedback, deleteFeedback } = UseFeedback();

  const handleAddFeedback = () => {
    if (newFeedback.trim()) {
      addFeedback(newFeedback);
      setNewFeedback('');
    }
  };

  return (
    <div className="p-8 max-w-3xl mx-auto">
     <h1 className="font-black text-yellow-300 mt-20 mb-10">User FeedBack</h1>

      <div className="flex justify-center items-center gap-5 mb-4">
        <textarea
          className="w-[70%] p-2 border border-gray-300 rounded-md"
          rows="2"
          value={newFeedback}
          onChange={(e) => setNewFeedback(e.target.value)}
          placeholder="Enter Your Note..."
        ></textarea>
        <button
          className="mt-2 px-4 py-2 bg-green-500 text-white rounded-md"
          onClick={handleAddFeedback}
        >
          Add Note
        </button>
      </div>

      <div>
        <h2 className="text-xl text-blue-500 font-black text-start">Notes: </h2>
        <ul className="space-y-4 mt-4">
          {feedbacks.map((feedback) => (
            <li key={feedback.id} className="p-2 bg-gray-600 rounded-md">
              <div className="flex justify-between items-center">
                <span>{feedback.text}</span>

                <div className="flex space-x-2">
                  <button
                    className="text-white border-b-3 border-b-yellow-600"
                    onClick={() => {
                      const newText = prompt("Edit your note :", feedback.text);
                      if (newText) editFeedback(feedback.id, newText);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="text-white border-b-3 border-b-red-600"
                    onClick={() => deleteFeedback(feedback.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default FeedBack;
