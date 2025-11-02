import {create} from 'zustand';

export const UseFeedback = create((set) => ({
  feedbacks: [],

  addFeedback: (text) => set((state) => ({
    feedbacks: [...state.feedbacks, { id: Date.now(), text }]
  })),

  editFeedback: (id, newText) => set((state) => ({
    feedbacks: state.feedbacks.map(feedback =>
      feedback.id === id ? { ...feedback, text: newText } : feedback
    )
  })),

  deleteFeedback: (id) => set((state) => ({
    feedbacks: state.feedbacks.filter(feedback => feedback.id !== id)
  }))
  
}));

