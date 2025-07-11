
export const studentsData = [
  {
    student_id: 1,
    full_name: "Alice Johnson",
    email: "alice.johnson@email.com",
    total_fee: 5000,
    fee_paid: 3000
  },
  {
    student_id: 2,
    full_name: "Bob Smith",
    email: "bob.smith@email.com",
    total_fee: 4500,
    fee_paid: 4500
  },
  {
    student_id: 3,
    full_name: "Charlie Brown",
    email: "charlie.brown@email.com",
    total_fee: 6000,
    fee_paid: 2000
  },
  {
    student_id: 4,
    full_name: "Diana Prince",
    email: "diana.prince@email.com",
    total_fee: 5500,
    fee_paid: 5500
  },
  {
    student_id: 5,
    full_name: "Edward Davis",
    email: "edward.davis@email.com",
    total_fee: 4000,
    fee_paid: 1500
  }
];

export const trainersData = [
  {
    trainer_id: 1,
    full_name: "John Doe",
    email: "john.doe@email.com"
  },
  {
    trainer_id: 2,
    full_name: "Jane Smith",
    email: "jane.smith@email.com"
  },
  {
    trainer_id: 3,
    full_name: "Mike Wilson",
    email: "mike.wilson@email.com"
  },
  {
    trainer_id: 4,
    full_name: "Sarah Johnson",
    email: "sarah.johnson@email.com"
  }
];

export const batchesData = [
  {
    batch_id: 1,
    trainer_id: 1,
    course_name: "React Development",
    days: "Mon, Wed, Fri",
    start_time: "09:00",
    end_time: "12:00"
  },
  {
    batch_id: 2,
    trainer_id: 2,
    course_name: "Python Programming",
    days: "Tue, Thu",
    start_time: "14:00",
    end_time: "17:00"
  },
  {
    batch_id: 3,
    trainer_id: 3,
    course_name: "Data Science",
    days: "Mon, Wed, Fri",
    start_time: "10:00",
    end_time: "13:00"
  },
  {
    batch_id: 4,
    trainer_id: 4,
    course_name: "Machine Learning",
    days: "Sat, Sun",
    start_time: "09:00",
    end_time: "16:00"
  }
];

export const coursesData = [
  {
    course_id: 1,
    course_name: "React Development",
    duration: "3 months",
    fee: 5000
  },
  {
    course_id: 2,
    course_name: "Python Programming",
    duration: "2 months",
    fee: 4000
  },
  {
    course_id: 3,
    course_name: "Data Science",
    duration: "6 months",
    fee: 8000
  },
  {
    course_id: 4,
    course_name: "Machine Learning",
    duration: "4 months",
    fee: 6000
  },
  {
    course_id: 5,
    course_name: "Web Design",
    duration: "2 months",
    fee: 3500
  }
];

export const feedbackData = [
  {
    feedback_id: 1,
    student_id: 1,
    trainer_id: 1,
    rating: 5,
    comments: "Excellent teaching methods and very clear explanations."
  },
  {
    feedback_id: 2,
    student_id: 2,
    trainer_id: 2,
    rating: 4,
    comments: "Good course content, but could use more practical examples."
  },
  {
    feedback_id: 3,
    student_id: 3,
    trainer_id: 1,
    rating: 5,
    comments: "Amazing instructor! Very patient and knowledgeable."
  },
  {
    feedback_id: 4,
    student_id: 4,
    trainer_id: 3,
    rating: 4,
    comments: "Great course structure and comprehensive material."
  },
  {
    feedback_id: 5,
    student_id: 5,
    trainer_id: 2,
    rating: 3,
    comments: "Average experience. Could be improved with more interaction."
  }
];
