import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // Updated to match your .env file
  },
});

export const sendOverdueNotification = async (userEmail: string, bookTitle: string, dueDate: Date) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: userEmail,
    subject: 'Library Book Overdue Notice',
    text: `Dear User,\n\nThe book "${bookTitle}" was due on ${dueDate.toLocaleDateString()}. Please return it as soon as possible to avoid additional fines.\n\nBest regards,\nLibrary Team`,
  };

  return transporter.sendMail(mailOptions);
};

export const sendDueDateReminder = async (userEmail: string, bookTitle: string, dueDate: Date) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: userEmail,
    subject: 'Library Book Due Date Reminder',
    text: `Dear User,\n\nThis is a reminder that the book "${bookTitle}" is due on ${dueDate.toLocaleDateString()}.\n\nBest regards,\nLibrary Team`,
  };

  return transporter.sendMail(mailOptions);
};

export default {
  sendOverdueNotification,
  sendDueDateReminder,
};